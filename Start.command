#!/bin/bash
# Amadry Chart Pro: double-click this file to start it (Mac). On Linux use start.sh, on Windows Start.bat.
# It starts the server on this computer and opens the page in your browser. Close the window to stop it.

cd "$(dirname "$0")" || exit 1

PY=""
for c in python3 /usr/bin/python3 /opt/homebrew/bin/python3 /usr/local/bin/python3 /Library/Developer/CommandLineTools/usr/bin/python3 python; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 8) else 1)' >/dev/null 2>&1; then PY="$c"; break; fi
done

if [ -z "$PY" ]; then
  echo "Amadry Chart Pro needs Python 3.8 or newer, and it was not found on this computer."
  echo
  if [ "$(uname)" = "Darwin" ]; then
    echo "On a Mac, either:"
    echo "  - type this in Terminal and press Return, then follow the window that opens:   xcode-select --install"
    echo "  - or install Python from https://www.python.org/downloads/"
  else
    echo "Install it with your system's package manager (for example:  sudo apt install python3 ),"
    echo "or from https://www.python.org/downloads/"
  fi
  echo
  echo "Then start this file again."
  read -r -p "Press Return to close. " _
  exit 1
fi

"$PY" tools/start.py
code=$?
if [ "$code" -ne 0 ]; then echo; read -r -p "Press Return to close. " _; fi
exit "$code"
