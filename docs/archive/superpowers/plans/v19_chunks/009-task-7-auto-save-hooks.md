> Archived 2026-12-28: completed (evidence: chunk of the MemPalace gap-closing plan (v1.9.0 shipped; CHANGELOG 1.9.0)).

## Task 7: Auto-save hooks

**Files:**
- Create: `hooks/memoryjs_save_hook.sh`
- Create: `hooks/memoryjs_precompact_hook.sh`
- Create: `hooks/README.md`

- [x] **Step 1: Create save hook**

Create `hooks/memoryjs_save_hook.sh`:

```bash
#!/bin/bash