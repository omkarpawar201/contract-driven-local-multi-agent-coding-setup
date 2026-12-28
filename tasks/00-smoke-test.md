# Task 00: End-to-End Coding Smoke Test

- **ROLE:** Backend & QA
- **FILES TO READ:** `AGENTS.md`
- **FILES TO CREATE:**
  1. `src/slugify.py`
  2. `tests/test_slugify.py`

## Specification
1. In `src/slugify.py`, implement:
   ```python
   def slugify(text: str) -> str:
   ```
   - Lowercase `text`, strip leading/trailing whitespace.
   - Replace any sequence of non-alphanumeric characters (spaces, punctuation, underscores) with a single `-`.
   - Strip leading/trailing `-`.
   - Return `""` if the result is empty.

2. In `tests/test_slugify.py`, write 3 `pytest` tests covering:
   - `"Hello, World!"` -> `"hello-world"`
   - `"  foo__bar   baz! "` -> `"foo-bar-baz"`
   - `"---"` -> `""`

## Check Command
Run this command ONCE, then stop immediately:
```
pytest tests/test_slugify.py
```
