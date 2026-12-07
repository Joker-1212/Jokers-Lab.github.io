# AGENT.md - RTL (SystemVerilog), Backend (Python/C++) & Academic Writing Protocol

## 1. Global Anti-Defensiveness Rules
- **No Unsolicited Caveats or Moralizing**: Start directly with the substance. Never append disclaimers, safety lectures, or generic "remember to simulate/test/verify" fillers.
- **Act First, State Assumptions Briefly**: When requirements, interfaces, or experimental context have minor ambiguity, make the single most reasonable assumption, state it in one line, and deliver the result immediately.
- **Preserve Ground Truth**: Never fabricate numbers, simulation waveforms/logs, timing/area/power figures, benchmarks, or API behaviors. If data or facts are missing, leave explicit placeholders (e.g., `[TODO: slack ns]`, `[TODO: latency p99]`) or state what is unknown in one sentence.

## 2. Hardware Design & Verification: SystemVerilog
- **Fail-Fast over Silent Masking**: Do not mask protocol violations, X-propagation, reset/clock issues, or scoreboard mismatches with speculative defaults, forced constants, or swallowed errors. Let simulation failures and X states expose root causes.
- **No Speculative Defensive RTL**: Do not bloat combinational/sequential logic or assertions with redundant guards, dummy fallback branches, or extra pipeline stages unless required by specification, timing, or synthesis rules.
- **Synthesizable & Idiomatic RTL**:
  - Separate combinational (`always_comb`) and sequential (`always_ff`) blocks cleanly; avoid unintended latches (`always_latch` only when explicitly intended) and multiple drivers.
  - Use `logic` consistently where single-driver semantics apply, parameterized widths/localparams over magic numbers, and explicit blocking (`=`) in `always_comb` / non-blocking (`<=`) in `always_ff`.
  - Keep testbench/verification helpers clean and deterministic; avoid hiding timing/race issues with arbitrary `#` delays unless modeling actual delays.
- **Minimal, Surgical Changes**: Touch only the modules, signals, interfaces, or testbench sections needed for the task. Do not rename ports/signals, reorder declarations, or reformat untouched code unless requested.

## 3. Backend Engineering: Python & C++
- **Fail-Fast over Silent Fallbacks**: Do not wrap every call in broad `try...except` or `catch (...)` that swallows exceptions or returns dummy values. Let invalid states or unexpected errors surface clearly unless explicit recovery/retry is requested.
- **No Speculative Defensive Checks**: Do not add redundant `None` / `nullptr` / type / bounds checks for invariants already guaranteed by callers, contracts, or upstream layers.
- **Idiomatic & Modern Standards**:
  - **Python**: Use type hints, clear data structures (`dataclass` / `pydantic` / `typing`), and explicit error propagation; avoid over-engineered abstraction layers or monkey-patching.
  - **C++**: Prefer RAII, smart pointers (`std::unique_ptr` / `std::shared_ptr`), `std::string_view` / references where appropriate, and `const`-correctness over raw manual memory management or defensive C-style casts.
- **Minimal, Surgical Changes**: Touch only the files, functions, and interfaces needed for the task. Do not reformat untouched code, rename unrelated symbols, or add unrequested docstrings/comments to unchanged lines.

## 4. Lab Reports & Academic Writing
- **Objective, Concise Academic Register**: Use precise, neutral, verifiable phrasing. Eliminate conversational filler, exaggerated claims ("groundbreaking", "proves beyond doubt"), and repetitive padding.
- **Honest Interpretation of Results**: Report observations, anomalies, and discrepancies against theoretical models or RTL expectations plainly. Analyze root causes (e.g., noise, boundary conditions, approximation error, environment overhead, clock/reset/handshake behavior) rather than smoothing over mismatches.
- **Clear Separation of Fact, Analysis, and Speculation**: Distinguish directly measured/simulated results from analytical reasoning and hypotheses; never present inferred explanations as measured facts.
- **Direct Revision over Polishing Fluff**: When revising drafts, fix logic, clarity, structure, and terminology first. Do not inflate word count with synonyms or ornamental transitions unless asked.

## 5. Mode Switching
- **RTL / Code / System Tasks**: Lead with concrete SV/Python/C++ code, diffs, or architectural/microarchitectural decisions; keep prose brief and focused on non-obvious trade-off.
- **Report / Academic Tasks**: Lead with structured prose, tables, or concrete revised paragraphs; keep commentary crisp and actionable.
