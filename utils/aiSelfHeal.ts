// utils/aiSelfHeal.ts
import { Locator, Page } from '@playwright/test';
import { buildSelfHealSystemPrompt } from './aiSelfHealPrompt';

type AriaRole = Parameters<Page['getByRole']>[0];

interface SelfHealConfig {
  timeout?: number;
  apiUrl?: string;
  model?: string;
  apiKey?: string;
}

interface HealResult {
  reason: string;
  parentRole?: string | null;
  parentName?: string | null;
  role: string;
  name: string;
}

const DEFAULT_CONFIG: Required<SelfHealConfig> = {
  timeout: 3000,
  apiUrl: process.env.LLM_API_URL || 'http://localhost:11434/v1/chat/completions',
  model: process.env.LLM_MODEL || 'qwen2.5-coder:7b',
  apiKey: process.env.LLM_API_KEY || '',
};

export async function healLocator(
  page: Page,
  primary: Locator,
  description: string,
  config: SelfHealConfig = {}
): Promise<Locator> {
  const { timeout, apiUrl, model, apiKey } = { ...DEFAULT_CONFIG, ...config };

  try {
    await primary.first().waitFor({ state: 'visible', timeout });
    return primary.first();
  } catch {
    console.warn(`[AI-HEAL] Failed locator: ${primary.toString()}`);
    console.warn(`[AI-HEAL] Looking for: "${description}". Asking Ollama to diagnose...`);
  }

  const snapshot = await page.locator('body').ariaSnapshot();
  const failedStr = primary.toString();

  // Detect whether the failed locator actually used a parent->child chain
  const isChained = (failedStr.match(/\.getByRole\(/g) || []).length > 0;

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      keep_alive: '60m',
      messages: [
        {
          role: 'system',
          content: buildSelfHealSystemPrompt(isChained),
        },
        {
          role: 'user',
          content: [
            `Failed locator: ${failedStr}`,
            `Target element: ${description}`,
            '',
            'ARIA Snapshot:',
            snapshot.slice(0, 4000),
          ].join('\n'),
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`[AI-HEAL] LLM request failed: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const raw = data.choices?.[0]?.message?.content?.trim();
  if (!raw) {
    throw new Error(`[AI-HEAL] LLM returned empty response for "${description}"`);
  }

  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error(`[AI-HEAL] Could not find JSON object in LLM response: ${raw}`);
  }

  const parsed = JSON.parse(jsonMatch[0]) as HealResult;
  console.warn(`[AI-HEAL] Diagnosis: ${parsed.reason}`);

  let healed: Locator;
  if (isChained && parsed.parentRole) {
    const parent = parsed.parentName
      ? page.getByRole(parsed.parentRole as AriaRole, { name: parsed.parentName })
      : page.getByRole(parsed.parentRole as AriaRole);

    healed = parent.getByRole(parsed.role as AriaRole, {
      name: parsed.name,
      exact: true,
    });

    console.warn(
      `[AI-HEAL] Resolved: page.getByRole('${parsed.parentRole}'${
        parsed.parentName ? `, { name: '${parsed.parentName}' }` : ''
      }).getByRole('${parsed.role}', { name: '${parsed.name}', exact: true })`
    );
  } else {
    healed = page.getByRole(parsed.role as AriaRole, {
      name: parsed.name,
      exact: true,
    });

    console.warn(
      `[AI-HEAL] Resolved: page.getByRole('${parsed.role}', { name: '${parsed.name}', exact: true })`
    );
  }

  const target = healed.first();
  await target.waitFor({ state: 'visible', timeout: 5000 });
  return target;
}