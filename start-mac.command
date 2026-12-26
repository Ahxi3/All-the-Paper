#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v uv >/dev/null; then
  echo "请先安装 uv  https://docs.astral.sh/uv/getting-started/installation/"
  exit 1
fi
if [[ ! -x .venv/bin/python ]]; then
  uv venv --python 3.12 --managed-python .venv
fi
uv pip install --python .venv/bin/python -r requirements.txt
exec .venv/bin/python -X utf8 atlas.py
