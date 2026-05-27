# Security Policy

Masla Yeh Hai is intended to become a public collaboration project. Security, privacy, and trust are mandatory.

## Reporting security issues

Do not report security vulnerabilities publicly in GitHub Issues.

If you discover a vulnerability, exposed secret, leaked credential, accidental private data exposure, or unsafe configuration, report it privately to the project owner through the official contact channel.

## Never include sensitive data

Do not commit or upload:

- API keys
- passwords
- tokens
- SSH keys
- `.env` files
- database URLs
- SMTP credentials
- private business data
- personal documents
- client data
- employer-owned data
- healthcare PHI
- patient information
- payer portal screenshots
- RCM reports from live systems
- confidential financial data

## Healthcare and RCM rule

Any healthcare, RCM, claim, billing, denial, payer, CPT, ICD, AR, or financial example must be:

- synthetic,
- anonymized,
- aggregated,
- publicly available, or
- explicitly cleared for public use.

No PHI is allowed in this repository.

## Secret handling

If a secret is accidentally committed:

1. Treat it as compromised.
2. Revoke or rotate it immediately.
3. Remove it from the repository.
4. Check Git history.
5. Document the incident internally.

## Dependency security

If this repository contains code, contributors should:

- avoid unmaintained packages,
- keep dependencies updated,
- review security alerts,
- avoid unnecessary permissions,
- prefer least-privilege access.

## AI and automation security

AI-generated code or documentation must be reviewed before merge. Do not paste private credentials, personal data, client data, PHI, or confidential source material into AI tools unless the tool and workflow are approved for that data type.
