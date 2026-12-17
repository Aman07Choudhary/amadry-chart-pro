#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Password lock for the chart page.  Needs Node 18 or newer, nothing else.
//
//   node tools/lock.mjs            lock the page: you choose an owner password and, if you like, a guest password
//   node tools/lock.mjs update     a locked site: hand a newer src/page.html to the server; it is installed at the owner's next sign-in
//   node tools/lock.mjs open       remove the lock again: index.html becomes the plain page
//
// How the lock works: the page is encrypted with a random key (AES-256-GCM). That key is stored once per password, wrapped with a key
// derived from the password (PBKDF2-SHA256, 250,000 rounds). index.html then holds only the lock screen and the encrypted page.
// The passwords are typed here, on your own computer, and are never written anywhere.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const F = { page: path.join(ROOT, "src", "page.html"), tpl: path.join(ROOT, "src", "unlock.html"), index: path.join(ROOT, "index.html"),
            upd: path.join(ROOT, ".update"), data: path.join(ROOT, "data") };
const ROUNDS = 250000;
const b64 = b => Buffer.from(b).toString("base64");
const sha = v => crypto.createHash("sha256").update(v).digest("hex");
const gcm = (key, iv, data) => { const c = crypto.createCipheriv("aes-256-gcm", key, iv); return Buffer.concat([c.update(data), c.final(), c.getAuthTag()]); };
const stop = msg => { console.error("\nStopped: " + msg); process.exit(1); };
const isLocked = text => text.slice(0, 1500).includes('class="lk"');
const read = (f, what) => { try { return fs.readFileSync(f, "utf8"); } catch (e) { stop(what + " was not found (" + path.relative(ROOT, f) + ")."); } };
const writeSafe = (f, text) => { const t = f + ".new"; fs.writeFileSync(t, text, { mode: 0o600 }); fs.renameSync(t, f); };

/* typed input: hidden on a terminal; read line by line when the input is piped (for scripts and tests) */
let piped = null;
function ask(question, hidden) {
  if (!process.stdin.isTTY) {
    if (piped === null) piped = fs.readFileSync(0, "utf8").split(/\r?\n/);
    process.stdout.write(question + "\n"); return Promise.resolve(piped.length ? piped.shift() : "");
  }
  return new Promise(resolve => {
    const inp = process.stdin; let s = ""; process.stdout.write(question);
    inp.setRawMode(true); inp.resume(); inp.setEncoding("utf8");
    const on = chunk => { for (const ch of chunk) {
      if (ch === "\u0003") { inp.setRawMode(false); process.stdout.write("\n"); process.exit(130); }
      if (ch === "\r" || ch === "\n") { inp.setRawMode(false); inp.pause(); inp.removeListener("data", on); process.stdout.write("\n"); return resolve(s); }
      if (ch === "\u007f" || ch === "\b") { if (s.length) { s = s.slice(0, -1); if (!hidden) process.stdout.write("\b \b"); } continue; }
      if (ch >= " ") { s += ch; if (!hidden) process.stdout.write(ch); } } };
    inp.on("data", on);
  });
}
async function newPassword(who, optional) {
  for (;;) {
    const a = await ask(who + " password" + (optional ? " (leave empty for none)" : "") + ": ", true);
    if (!a && optional) return "";
    if (a.length < 8) { console.log("  Use at least 8 characters."); if (!process.stdin.isTTY) stop("the password is too short."); continue; }
    const b = await ask("  the same again: ", true);
    if (a === b) return a;
    console.log("  The two did not match."); if (!process.stdin.isTTY) stop("the two passwords did not match.");
  }
}
function slot(password, role, pageKey) {
  const salt = crypto.randomBytes(16), raw = crypto.pbkdf2Sync(password, salt, ROUNDS, 32, "sha256"), iv = crypto.randomBytes(12);
  const fingerprint = sha(Buffer.concat([Buffer.from("gate1"), raw]));          // what the browser shows the server to prove it knows the password
  return { s: { s: b64(salt), i: b64(iv), w: b64(gcm(raw, iv, pageKey)), r: role }, g: sha(fingerprint) };   // the server keeps only a hash of that fingerprint
}

async function lock() {
  const page = read(F.page, "The page"), tpl = read(F.tpl, "The lock screen");
  if (isLocked(page)) stop("src/page.html is itself a locked page. It has to be the plain page.");
  if (tpl.split("__D__").length !== 2) stop("src/unlock.html is not the lock screen this tool expects.");
  if (fs.existsSync(F.index) && isLocked(fs.readFileSync(F.index, "utf8")) && !process.argv.includes("--again"))
    stop("index.html is locked already. To change the passwords, sign in and use Settings › Change passwords.\n" +
         "To install a newer page: node tools/lock.mjs update.   To lock afresh with new passwords: node tools/lock.mjs --again");
  console.log("Locking the page. The passwords are not shown while you type.\n");
  const owner = await newPassword("Owner", false), guest = await newPassword("Guest", true);
  if (guest && guest === owner) stop("the guest password has to differ from the owner's.");
  const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);
  const o = slot(owner, "owner", key), g = guest ? slot(guest, "guest", key) : null;
  const D = { i: b64(iv), c: b64(gcm(key, iv, Buffer.from(page, "utf8"))), n: ROUNDS, k: g ? [o.s, g.s] : [o.s], g: g ? { o: o.g, g: g.g } : { o: o.g } };
  fs.mkdirSync(F.data, { recursive: true });
  writeSafe(path.join(F.data, "runner_page.html"), page);                       // the server's own copy for the bots that run on this computer; it is never handed out over the network
  writeSafe(F.index, tpl.replace("__D__", () => JSON.stringify(D)));
  console.log("\nDone. index.html now holds the lock screen and the encrypted page" + (g ? ", with an owner and a guest sign-in." : ", with an owner sign-in."));
  console.log("Restart server.py if it is running, then open the site and sign in.");
}

function update() {
  const page = read(F.page, "The page"), tpl = read(F.tpl, "The lock screen");
  const ver = (page.match(/\bVER = "([^"]+)"/) || [])[1]; if (!ver) stop("the page's version was not found in src/page.html.");
  if (!fs.existsSync(F.index) || !isLocked(fs.readFileSync(F.index, "utf8"))) {
    writeSafe(F.index, page); console.log("The site is not locked: index.html is now the page of version " + ver + ". Reload the site."); return;
  }
  fs.mkdirSync(F.upd, { recursive: true });
  try { fs.unlinkSync(path.join(F.upd, "ver.txt")); } catch (e) {}
  writeSafe(path.join(F.upd, "page.html"), page); writeSafe(path.join(F.upd, "unlock_tpl.html"), tpl);
  writeSafe(path.join(F.upd, "ver.txt"), ver);                                 // written last: the server offers the update only once all three files are there
  console.log("Version " + ver + " is waiting. It is locked with your passwords and installed the next time the owner signs in.");
}

async function open() {
  const page = read(F.page, "The page");
  if (fs.existsSync(F.index) && isLocked(fs.readFileSync(F.index, "utf8"))) {
    const a = await ask("This removes the password lock: anyone who can reach the server can open the page. Type yes to go on: ", false);
    if (a.trim().toLowerCase() !== "yes") stop("nothing was changed.");
  }
  writeSafe(F.index, page); console.log("index.html is the plain page again. Restart server.py if it is running.");
}

const cmd = process.argv.slice(2).find(a => !a.startsWith("--")) || "lock";
if (cmd === "lock") await lock(); else if (cmd === "update") update(); else if (cmd === "open") await open();
else stop("unknown command “" + cmd + "”. Use: lock, update or open.");
