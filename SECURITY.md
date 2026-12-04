# Security Policy

## Supported version

Security fixes are applied to the latest code on `main` and the current `miner.zynintel.com` deployment. Older deployments and forks are not supported.

## Reporting a vulnerability

Email `hello@zynintel.com` with the subject `ZBTC miner security report`.

Include:

- A clear description of the affected page, script or contract interaction
- Reproduction steps and expected behavior
- The impact and any relevant screenshots or console output
- A suggested fix, if available

Do not open a public issue for an undisclosed vulnerability. Never send private keys, recovery phrases, passwords, session cookies or API tokens.

ZYN will acknowledge reports and coordinate a fix and disclosure when the issue is verified.

## Scope note

The public miner is read-only until a user deliberately connects a wallet and signs a Base transaction. Wallet compromise, market loss, low liquidity and third-party provider outages are not application vulnerabilities unless ZYN code or configuration caused the exposure.
