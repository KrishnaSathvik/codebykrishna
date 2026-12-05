# Deterministic motion and capture

Derive animation progress from one canonical time `t`, not independent accumulating timers, if reproducibility is a requirement. Each widget should provide a pure mapping `(t, state) -> view` or an equivalent deterministic timeline. For a loop, ensure end state connects to start state without visual jumps. Add `prefers-reduced-motion` support. If a URL capture parameter is implemented, document its exact accepted values and verify it actually pauses the entire composition; don't merely claim `?t=` works.
