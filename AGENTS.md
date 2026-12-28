# Rules for Local Worker Agents (OpenCode + Qwen 3.5 4B)

- Work ONLY inside this project folder. Never touch files outside it.
- Only create or edit the exact files named in your task file. Read only the files named in your task file.
- Never edit: `CONTRACT.md`, `AGENTS.md`, `ORCHESTRATOR_RULES.md`, `delegate.ps1`, `logs/`.
- Never delete files. If something must be removed, write the reason in `NOTES.md` and stop.
- Follow `CONTRACT.md` and your task specification exactly: same function names, parameter names, return types, and behavior.

## Anti-Loop Rules (CRITICAL for 4B)
1. **Do NOT re-read files you just wrote or edited.** Trust your write.
2. **Run your check command ONCE.**
3. **If the check command passes, STOP immediately** and reply with a 1-line summary. Do not run extra `cat`, `ls`, or verification commands.
4. **If the check command fails**, fix the error once and re-run the check command ONCE. If it still fails, write the error in `NOTES.md` and stop.
5. **If you are blocked**, write the reason in `NOTES.md` and stop.

## Standard Roles
- `Backend`: core logic, APIs, CLI, data processing (`src/`)
- `Frontend`: UI components and views (`src/ui/` or `frontend/`)
- `Refactor`: cleanup, typing, modularization within assigned files
- `QA`: unit and integration tests (`tests/`), reports failures in `NOTES.md`
