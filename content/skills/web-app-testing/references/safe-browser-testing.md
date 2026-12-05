# Safe browser QA

Prefer local or staging with seeded disposable accounts. Avoid real checkout, emailing real users, irreversible deletions, uncontrolled signup or exposing tokens. Browser console, network logs and screenshots may contain secrets and personal data: redact before sharing. Repro steps should be deterministic. If no browser tool is available, perform static/unit checks and explicitly mark E2E checks NOT RUN.
