---
name: Bug report
description: Report something broken or incorrect
title: "[Bug]: "
labels: ["bug", "needs-review"]
body:
  - type: markdown
    attributes:
      value: |
        Thank you for helping improve Masla Yeh Hai. Do not include passwords, private data, PHI, client files, or confidential screenshots.
  - type: textarea
    id: problem
    attributes:
      label: What is broken?
      description: Explain the issue clearly.
      placeholder: Describe the problem.
    validations:
      required: true
  - type: textarea
    id: steps
    attributes:
      label: Steps to reproduce
      description: List the steps if this is a technical or website issue.
      placeholder: |
        1. Go to...
        2. Click...
        3. See error...
    validations:
      required: false
  - type: textarea
    id: expected
    attributes:
      label: Expected behavior
      placeholder: What should have happened?
    validations:
      required: false
  - type: textarea
    id: screenshots
    attributes:
      label: Screenshots
      description: Only add screenshots if they do not expose private or sensitive information.
    validations:
      required: false
  - type: checkboxes
    id: safety
    attributes:
      label: Safety confirmation
      options:
        - label: I confirm this issue does not contain passwords, API keys, PHI, private personal data, client data, or confidential information.
          required: true
