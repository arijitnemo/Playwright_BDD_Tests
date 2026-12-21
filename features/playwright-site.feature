Feature: Playwright Official Website Practice with Ollama based Self-Healing
  As a visitor to the Playwright official website
  I want to navigate, search documentation, and interact with site controls
  So that I can learn about Playwright and find relevant guides

  Background:
    Given I am on the Playwright homepage

  @smoke
  Scenario: Verify Playwright homepage title and hero section
    Then the page title should contain "Playwright"
    And the hero heading should be visible
    And the hero heading should contain "Playwright enables reliable web automation"
    And the "Get started" link should be visible

  @navigation
  Scenario: Navigate to Get Started documentation
    When I click on the "Get started" link
    Then the URL should contain "/docs/intro"
    And the "Installation" heading should be visible

  @navigation
  Scenario Outline: Navigate through top navigation bar links
    When I click on the "<navItem>" navigation link
    Then the URL should contain "<expectedPath>"

    Examples:
      | navItem   | expectedPath      |
      | Docs      | /docs/intro       |
      | MCP       | /mcp/introduction |
      | CLI       | /agent-cli/introduction |
      | API       | /docs/api/class-playwright |

  @search
  Scenario: Search for a topic in documentation
    When I open the search modal
    And I search for "locators"
    Then search results should be displayed
    When I select the first search result
    Then the URL should contain "locators"

  @ui
  Scenario: Toggle dark and light color theme
    When I click the color mode toggle button
    Then the site theme should change
