#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0
"""Starts Amadry Chart Pro on this computer and opens it in your browser.

You do not run this file yourself: double-click  Start.command  (Mac),  Start.bat  (Windows) or  start.sh  (Linux).
It starts server.py, waits until the page answers, opens http://localhost:8080 and then keeps running.
Closing the window, or pressing Ctrl+C in it, stops the server again.

Another port:  set the environment variable PORT before starting, for example  PORT=9000 ./start.sh
"""
import json
import os
import signal
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser

if sys.version_info < (3, 8):
    print("Amadry Chart Pro needs Python 3.8 or newer. This is Python %d.%d." % sys.version_info[:2])
    print("Install a newer Python from https://www.python.org/downloads/ and start again.")
    sys.exit(1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(ROOT, "server.log")
try:
    PORT = int(os.environ.get("PORT", "8080"))
except ValueError:
    print("PORT has to be a number, for example 8080.")
    sys.exit(1)
URL = "http://localhost:%d/" % PORT
DIRECT = urllib.request.build_opener(urllib.request.ProxyHandler({}))          # this computer is asked directly, never through a proxy


def is_ours():
    """True when this project's server answers on the port."""
    try:
        with DIRECT.open(URL + "rec/upd/status", timeout=2) as r:
            return json.loads(r.read().decode("utf-8")).get("ok") is True
    except Exception:
        return False


def port_in_use():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(1)
        return s.connect_ex(("127.0.0.1", PORT)) == 0


def open_browser():
    ok = False
    try:
        ok = webbrowser.open(URL)
    except Exception:
        ok = False
    if not ok:
        print("Your browser did not open by itself. Open this address in it:  " + URL)


def last_lines(n=15):
    try:
        with open(LOG, encoding="utf-8", errors="replace") as fh:
            return "".join(fh.readlines()[-n:]).rstrip()
    except OSError:
        return ""


def main():
    print("Amadry Chart Pro")
    print("----------------")
    if not os.path.exists(os.path.join(ROOT, "server.py")):
        print("server.py was not found next to this file. Keep the whole folder together and start again.")
        return 1
    if is_ours():
        print("It is already running. Opening " + URL)
        open_browser()
        return 0
    if port_in_use():
        print("Port %d on this computer is used by another program, so the server cannot start there." % PORT)
        print("Close that program, or start on another port (see the top of tools/start.py).")
        return 1

    try:                                                                       # the server's own messages go to server.log, so this window stays readable
        if os.path.exists(LOG) and os.path.getsize(LOG) > 5000000:
            os.replace(LOG, LOG + ".old")
        log = open(LOG, "a", encoding="utf-8")
    except OSError:
        log = subprocess.DEVNULL
    print("Starting the server…")
    proc = subprocess.Popen([sys.executable, os.path.join(ROOT, "server.py")], cwd=ROOT, stdin=subprocess.DEVNULL, stdout=log, stderr=subprocess.STDOUT)

    def stop(*_):
        if proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=10)
            except subprocess.TimeoutExpired:
                proc.kill()
        print("\nStopped.")
        sys.exit(0)

    for name in ("SIGTERM", "SIGHUP"):                                         # the window was closed
        if hasattr(signal, name):
            signal.signal(getattr(signal, name), stop)

    try:
        up = False
        for _ in range(120):                                                   # up to a minute
            if proc.poll() is not None:
                break
            if is_ours():
                up = True
                break
            time.sleep(0.5)
        if not up:
            if proc.poll() is None:
                proc.terminate()
            print("The server did not start. Its last messages (from server.log):\n")
            print(last_lines() or "(server.log is empty)")
            return 1
        print("It is running:  " + URL)
        open_browser()
        print("\nKeep this window open while you use the page.")
        print("To stop: close this window, or press Ctrl+C here.")
        proc.wait()
        print("\nThe server stopped by itself. Its last messages (from server.log):\n")
        print(last_lines() or "(server.log is empty)")
        return 1
    except KeyboardInterrupt:
        stop()


if __name__ == "__main__":
    sys.exit(main())
