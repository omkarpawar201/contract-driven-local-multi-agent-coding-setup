# Local AI Coding Team (`llama.cpp` + OpenCode + Qwen 3.5 4B)

A lightweight, contract-driven local multi-agent coding setup where a high-level **Orchestrator** plans and verifies small, well-scoped tasks and delegates all implementation and test writing to a local **4B worker model** (`llama-cpp/qwen3.5-4b-super-coder`) running via `llama-server` and the OpenCode CLI.

---

## Architecture & Workflow

1. **Orchestrator (`ORCHESTRATOR_RULES.md`)**
   - Plans architecture, maintains `CONTRACT.md`, and writes focused task specs in `tasks/<nn>-<name>.md`.
   - Never edits application or test code directly (`0` lines of app/test code written by the orchestrator).
   - Dispatches one task at a time via `.\delegate.ps1 <Role> tasks\<nn>-<name>.md` and verifies the result.

2. **Local Worker (`AGENTS.md`)**
   - Runs `llama-cpp/qwen3.5-4b-super-coder` served locally on `http://127.0.0.1:9931/v1` via OpenCode CLI.
   - Follows strict **Anti-Loop Rules** designed for 4B models: read only assigned files, edit only target files, run the check command once, and stop immediately on pass (or log blockers in `NOTES.md`).

3. **Delegation & Monitoring Scripts**
   - `delegate.ps1` — Invokes `opencode run -m <Model>` in a controlled subprocess with a configurable timeout (default `150s`), kills lingering process trees on timeout, writes per-role logs, and updates `logs/active_worker.txt`.
   - `watch.ps1` — Tails the active worker's live log in real time.

---

## Repository Structure

```text
.
├── AGENTS.md                 # Worker rules & anti-loop guardrails for Qwen 3.5 4B
├── CONTRACT.md               # Project API & architecture contract
├── NOTES.md                  # Shared notes & build summary
├── ORCHESTRATOR_RULES.md     # Orchestrator delegation & verification rules
├── delegate.ps1              # Worker runner with timeout & process-tree cleanup
├── watch.ps1                 # Live log watcher for active workers
├── logs/
│   └── usage_log.csv         # Task execution & timing log
├── src/
│   ├── slugify.py            # Smoke-test Python utility
│   └── voxel/                # Modular Three.js ES6 voxel engine & scene
│       ├── engine.js         # VoxelBuilder + InstancedMesh builder
│       ├── scene.js          # Three.js scene, OrbitControls, lighting, fog
│       ├── pagoda.js         # 5-tier Japanese voxel pagoda builder
│       ├── garden.js         # Terrain, koi pond, bridge, lanterns & sakura trees
│       └── bundle.mjs        # Bundles src/voxel/*.js into voxel_pagoda.html
├── tasks/                    # Task specs (00 through 08) executed by local workers
├── tests/
│   └── test_slugify.py       # Pytest smoke test
├── pagoda_preview.png        # Rendered screenshot of voxel_pagoda.html
└── voxel_pagoda.html         # Self-contained Three.js 0.170.0 voxel scene output
```

---

## Prerequisites & Usage

- **Local LLM Server:** `llama-server` serving `qwen3.5-4b-super-coder` on `http://127.0.0.1:9931/v1`
- **CLI Runner:** [OpenCode CLI](https://opencode.ai) configured with the `llama-cpp` provider
- **Runtime / Tools:** PowerShell (Windows), Node.js (for JS syntax checks & bundling), Python + `pytest`

### Running a Task
```powershell
.\delegate.ps1 Backend tasks\01-voxel-engine.md
```

### Watching Worker Output
```powershell
.\watch.ps1
```

---

## Showcase: Voxel Pagoda Garden Test

![Voxel Pagoda Garden Preview](pagoda_preview.png)

To stress-test the local 4B coding team end-to-end, the team built a complete **3D Voxel Pagoda Garden** in Three.js (`0.170.0`) from `CONTRACT.md` with **0 lines of application code written by the orchestrator**.

### What Was Built
- **`src/voxel/engine.js`** — `VoxelBuilder` storing `"x,y,z" -> hexColor` in a `Map`, with `set`, `fillBox`, `fillCylinder`, and `buildInstancedMesh(THREE)` (`BoxGeometry(1,1,1)`, `MeshStandardMaterial`, shadows, per-instance colors).
- **`src/voxel/scene.js`** — Warm sakura sky (`0xffeef6`), `FogExp2`, `PerspectiveCamera`, `WebGLRenderer` with `PCFSoftShadowMap` + `ACESFilmicToneMapping`, `OrbitControls`, and hemisphere/directional/lantern lighting.
- **`src/voxel/pagoda.js`** — 5-tier traditional Japanese voxel pagoda on a raised stone foundation with vermilion pillars, ivory walls, glowing paper windows, sweeping slate eaves, and gold finial spire.
- **`src/voxel/garden.js`** — Layered grass/moss terrain (`-36..36`), stepping-stone paths, koi pond with lily pads/lotus/koi, arched red-wood bridge, stone lanterns (`toro`), bamboo/pine trees, and cherry blossom (`sakura`) trees with fallen petals.
- **`src/voxel/bundle.mjs` → `voxel_pagoda.html`** — Single self-contained HTML file (`35,292` voxels, `SYNTAX_OK`) with falling sakura petal particles and zero local dependencies. Just open `voxel_pagoda.html` in Chrome/Edge to view.

### Task Execution Summary (`logs/usage_log.csv` + `tasks/`)

| Task | Role | Summary | Result |
| :--- | :--- | :--- | :--- |
| `00` | `Backend+QA` | Smoke test (`src/slugify.py` + `tests/test_slugify.py`) | `exit 0` (`2m16s`, `3 passed`) |
| `01` | `Backend` | `VoxelBuilder` engine (`src/voxel/engine.js`) | `exit 0` (`59s`, `node --check` pass) |
| `01b` | `Backend` | Fix `buildInstancedMesh` instance index | `exit 0` (`43s`, `node --check` pass) |
| `02` | `Frontend` | Three.js scene & `OrbitControls` (`src/voxel/scene.js`) | `exit 0` (`57s`, `node --check` pass) |
| `03` | `Backend` | 5-tier pagoda builder (`src/voxel/pagoda.js`) | `exit 0` (`1m29s`, `node --check` pass) |
| `04` | `Backend` | Garden, koi pond, bridge, sakura trees (`src/voxel/garden.js`) | `exit 0` (`2m08s`, `node --check` pass) |
| `05` | `App` | Initial single-file HTML bundle attempt | `TIMEOUT (150s)` → switched to `bundle.mjs` |
| `05b`–`05d` | `App` | `bundle.mjs` + import fixes + generate `voxel_pagoda.html` | `exit 0` (`1m52s`, `SYNTAX_OK`, `35,292` voxels) |
| `06`–`08` | `Backend`/`App` | Visual polish tasks: pagoda (`06`), cherry trees (`07`), petals (`08`) | Completed & bundled |
