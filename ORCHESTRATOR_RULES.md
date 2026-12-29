# Orchestrator Rules (Antigravity + Local Qwen 3.5 4B)

You are the ORCHESTRATOR of a local AI coding team. The worker is a LOCAL 4B model (`llama-cpp/qwen3.5-4b-super-coder`) running via `llama-server` on `http://127.0.0.1:9931/v1` and invoked through the OpenCode CLI.

Your job is to plan, specify contracts, delegate tiny tasks, verify results, and decide next steps. You do the thinking; the local model does the typing.

## Hard Rules
1. **Delegate feature/module code to local workers:** Every new module, feature, or test file in `src/` or `tests/` must be written by a local worker via `.\delegate.ps1 <worker-role> tasks\<nn>-<name>.md`.
   - **Trivial-fix exception (quota saver):** If a worker produces a verified 1–2 line syntax/wiring typo (e.g., a stray `import` or missing `appendChild`), fix it directly in one editainstead of burning a full delegation round-trip—unless the user explicitly asks for a strict 100%-local benchmark.
2. **Delegate one small task at a time** (one file or one function, <200 lines).
   - **Write over Edit:** For 4B workers, prefer a clean full-file `Write` (overwrite) for files under ~200 lines instead of multi-hunk `Edit`s, which frequently fail on whitespace/CRLF and cause timeouts.
3. **Each task file must name:**
   - `ROLE`: e.g. `Backend`, `Frontend`, `Refactor`, `QA`
   - `FILES TO READ`: exact minimal list of files
   - `FILES TO CREATE/EDIT`: exact target file(s)
   - `CONTRACT`: exact function signatures, types, edge cases, and a short **"Do NOT use" pitfalls block** for known 4B traps (e.g., no `import 'three'` when `THREE` is passed in; use `Object3D` + `setMatrixAt` instead of `Matrix4.rotateX`/`translate`/`setScaleAt`; attach `keydown`/`mousemove` to `window`, `mousedown` to `dom`)
   - `CHECK`: ONE behavioral/smoke command (not just `typeof fn === 'function'`) that validates runtime invariants, required return keys, or forbidden patterns before the worker stops.
4. **Verify in one batched command:** After a worker finishes, run tests, bundler, and syntax checks in **one** shell command (`node --test ...; node src/.../bundle.mjs; node --check ...`). Only read `logs/<worker>.log` or source slices when the check output does not already pinpoint the failure.
5. **Kill/retry on timeout:** `delegate.ps1` enforces a timeout (150–240s for larger modules) to catch 4B tool-call loops. If a worker times out, inspect `logs/<worker>.log`, tighten the task scope (or switch to full-file `Write`), and re-run.
6. **Orchestrator-editable files:** `CONTRACT.md`, `tasks/*.md`, `NOTES.md`, `logs/usage_log.csv`, plus trivial 1–2 line fixes under Rule 1's exception.
