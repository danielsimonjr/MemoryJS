> Archived 2026-12-28: completed (evidence: chunk of the MemPalace gap-closing plan (v1.9.0 shipped; CHANGELOG 1.9.0)).

## Setup

Add to your Claude Code `settings.json`:

\`\`\`json
{
  "hooks": {
    "Stop": [{"matcher": "", "hooks": [{"type": "command", "command": "/path/to/hooks/memoryjs_save_hook.sh"}]}],
    "PreCompact": [{"matcher": "", "hooks": [{"type": "command", "command": "/path/to/hooks/memoryjs_precompact_hook.sh"}]}]
  }
}
\`\`\`
