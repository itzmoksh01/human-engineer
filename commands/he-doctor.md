---
description: Check that human-engineer is installed and working. Explains the result in plain words.
---
Run this and show me the result (try the first path that exists):
`node "$CLAUDE_PROJECT_DIR/.claude/hooks/human-engineer/he-hook.js" doctor`
or `node ~/.claude/hooks/human-engineer/he-hook.js doctor`
Then explain in plain words: what is OK, what FAILED, and the exact step to fix each failure. If everything is OK, say so in one line.

If you installed it as a plugin, the hooks are registered by the plugin itself; find `hooks/he-hook.js` inside the plugin folder (search `~/.claude/plugins`) and run it with `doctor`.