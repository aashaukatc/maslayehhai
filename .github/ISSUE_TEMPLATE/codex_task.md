---
name: Codex task
description: Create a focused task for Codex or an AI coding agent
title: "[Codex]: "
labels: ["codex", "automation", "needs-review"]
body:
  - type: markdown
    attributes:
      value: |
        Use this template for AI-agent-ready work. Keep the scope small and review all output before merge.
  - type: textarea
    id: objective
    attributes:
      label: Objective
      description: What should the agent accomplish?
      placeholder: Example: Update the homepage navigation to include Blog linking to https://maslayehhai.blog
    validations:
      required: true
  - type: textarea
    id: files
    attributes:
      label: Relevant files
      description: List files or folders the agent should inspect or modify.
      placeholder: |
        - index.html
        - assets/css/site.css
        - README.md
    validations:
      required: false
  - type: textarea
    id: constraints
    attributes:
      label: Constraints
      description: Rules the agent must follow.
      placeholder: |
        - Do not add secrets or private data.
        - Preserve brand colors.
        - Keep changes minimal.
    validations:
      required: true
  - type: textarea
    id: acceptance
    attributes:
      label: Acceptance criteria
      description: How will we know the task is done?
      placeholder: |
        - Blog link appears in top navigation.
        - No broken links are introduced.
        - Existing design remains intact.
    validations:
      required: true
  - type: checkboxes
    id: safety
    attributes:
      label: Safety confirmation
      options:
        - label: This task does not require PHI, client data, credentials, private personal data, or employer-owned data.
          required: true
