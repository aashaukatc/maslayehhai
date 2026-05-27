---
name: Idea proposal
description: Suggest an app, content, research, course, or community idea
title: "[Idea]: "
labels: ["idea", "needs-review"]
body:
  - type: markdown
    attributes:
      value: |
        Use this template for constructive ideas. Keep it practical, respectful, and safe.
  - type: dropdown
    id: category
    attributes:
      label: Idea category
      options:
        - App / Tool
        - Content / Editorial
        - Course / Education
        - Research / Survey
        - Dashboard / Data
        - Community
        - Sponsorship / Partnership
        - Website / GitHub Pages
        - Automation / AI Workflow
        - Other
    validations:
      required: true
  - type: textarea
    id: problem
    attributes:
      label: What problem does this solve?
      placeholder: Explain the real-world problem.
    validations:
      required: true
  - type: textarea
    id: solution
    attributes:
      label: Proposed solution
      placeholder: Explain the idea simply.
    validations:
      required: true
  - type: textarea
    id: audience
    attributes:
      label: Who benefits?
      placeholder: Students, job-seekers, families, professionals, creators, etc.
    validations:
      required: false
  - type: textarea
    id: success
    attributes:
      label: What would success look like?
      placeholder: Define the practical outcome.
    validations:
      required: false
  - type: checkboxes
    id: safety
    attributes:
      label: Safety confirmation
      options:
        - label: I confirm this idea does not require private data, PHI, confidential files, unsafe claims, or unauthorized copyrighted material.
          required: true
