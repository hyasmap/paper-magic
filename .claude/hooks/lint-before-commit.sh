#!/bin/bash
# PreToolUse(Bash) hook: git commit の前に lint を実行し、失敗したら commit をブロックする。
cmd=$(jq -r '.tool_input.command // ""')

# git commit 以外のコマンドは素通し
echo "$cmd" | grep -qE '(^|[;&|[:space:]])git[[:space:]]+commit' || exit 0

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if ! npm run lint >&2; then
  echo "lint に失敗しました。エラーを修正してから commit してください。" >&2
  exit 2
fi
