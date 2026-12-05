# MVP blueprint

Record: user, problem, success action, top three flows, data entities, access policy, core screens, error/empty states, metrics of working behavior, non-goals. Define acceptance criteria with observable results: "Create an item, reload, and see it" is testable; "fully functional" is not.

Implementation sequence: repository baseline → data/state contract → first vertical slice → error paths → next slice → regression checks. If integrating payments, auth, file storage, email, or webhooks, use a reputable supported solution and never substitute a UI mock for actual security.
