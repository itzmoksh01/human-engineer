# Security review (practical, OWASP-lite)

Contents: Mindset | Checklist by area | Supply chain | Secrets | Severity | Report

## Mindset
Assume inputs are hostile and mistakes are expected. Look for the cheap, common holes first. Never test against systems the user does not own. Never exfiltrate or print secrets, even to prove a point.

## Checklist by area
**Injection:** SQL built by string concatenation; shell commands built from input; template or HTML built from input; `eval`, `Function`, `exec`, `pickle.loads` on untrusted data; path built from user input (`..`, absolute paths, symlinks); regex that can backtrack badly (ReDoS).
**Auth and access:** missing auth on a route; authorization checked only in the UI; IDs from the client trusted (can user A read user B's record?); weak session or token handling; default or hard-coded credentials; password storage not using a slow salted hash.
**Data exposure:** secrets, tokens or personal data in logs, errors, URLs, client bundles or git history; verbose error messages to users; CORS set to `*` with credentials; debug mode on.
**Web:** missing output escaping (XSS); CSRF on state-changing routes; open redirects; unsafe file uploads (type, size, path, execution); missing rate limits on login, signup, reset and expensive endpoints.
**Crypto and transport:** home-made crypto; MD5 or SHA1 for security; disabled TLS verification; predictable random for tokens (use a secure random source).
**Config and ops:** permissive file or bucket permissions; secrets in CI logs; containers running as root; dependencies with known critical issues.

## Supply chain
- New dependency: is it maintained, widely used, and the exact name (typosquats)? Pin the version in the project's style. Prefer fewer dependencies.
- Install scripts (`postinstall`) and `curl | sh` steps are code execution: read them first.
- Lockfile changes should match the intended change only.
- Do not add a package to save a few lines.

## Secrets
Env vars or a secret store only. `.env` is git-ignored; `.env.example` has placeholders. If a real secret was committed or pasted anywhere, tell the user to rotate it; removing it from the latest commit is not enough.

## Severity
- **Critical:** remote code execution, auth bypass, exposed secrets or data, SQL injection.
- **High:** broken authorization, stored XSS, insecure direct object reference.
- **Medium:** missing rate limits, weak validation, verbose errors.
- **Low:** hardening and hygiene.

## Report
For each finding: severity, file:line, what is wrong, how it could be abused (one sentence, no exploit code), the smallest fix. End with what was not reviewed. No claim of "secure"; say "no issues found in the areas reviewed".
