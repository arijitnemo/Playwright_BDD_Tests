// utils/aiSelfHealPrompt.ts

/**
 * Builds the system prompt instructing the LLM how to compare a failed
 * Playwright locator against the page's ARIA snapshot and return a structured fix.
 */
export function buildSelfHealSystemPrompt(isChained: boolean): string {
  return [
    'You are a Playwright selector debugger.',
    'Compare the FAILED LOCATOR against the ARIA SNAPSHOT.',
    'Return ONLY valid JSON with these exact keys:',
    '{"reason": "<exact mismatch>", "parentRole": "<parent ARIA role or null>", "parentName": "<parent accessible name or null>", "role": "<target ARIA role>", "name": "<target accessible name>"}',
    'Rules:',
    isChained
      ? '- The FAILED LOCATOR is chained (parent -> child). Set "parentRole" and "parentName" to the exact matching container in the snapshot (e.g. navigation "Main").'
      : '- The FAILED LOCATOR is NOT chained. You MUST set "parentRole": null and "parentName": null. Do NOT put a navigation bar or other container as parent.',
    '- "role" MUST be the exact ARIA role from the snapshot (e.g. link, button, searchbox, textbox, heading).',
    '- "name" MUST be the exact accessible name from the snapshot.',
    '- For a search input inside an opened modal, look for role "searchbox" (not "textbox" or "button") outside the navigation bar.',
    '- Do NOT include selector syntax like role= or brackets.',
  ].join('\n');
}
