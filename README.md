# Amadry Chart Pro

A self-hosted trading chart and market-data desk that runs on your own computer: one Python file serves one web page.
Charts are drawn by [Vela](https://velacharts.dev), LuxAlgo's open-source charting library, and everything else is
built around it: order flow, options, a data hub, paper trading and optional AI summaries.

> **Not financial advice.** This is a personal project, published as it is. It describes and ranks what the data
> shows; it does not know where a market will go. Figures can be late, missing or wrong. The code as published sends
> no orders to any broker or exchange: trading inside it happens on a paper account.

## What is in it

- **Charts**: Vela's workspace (layouts, drawing tools, indicators, replay) with live crypto data from Binance,
  Bybit, OKX, Coinbase, Hyperliquid and Deribit, plus an older built-in chart engine as a fallback.
- **Order flow**: liquidations, large market orders, order-book walls, tape, footprint and volume profiles, a
  liquidation heatmap, and a recorder that keeps history while the page is closed.
- **Options**: BTC options from Deribit; Indian index and MCX options through your own Dhan account, with an
  *Option analysis* page (open interest, volatility, gamma, expiries, participant positions) and a *Best option* page.
- **Data hub**: about forty pages, among them statistics and volatility by day and session, outlooks, an economic
  calendar, news and Telegram channels, ETF flows, prediction markets, a watchlist and alerts.
- **Trading tools**: a paper account, a strategy tester on the loaded candles, and bots that trade the paper account.
- **Scripts**: a day divider and a small reader for the common part of Pine Script (see *Not included* below).
- **Optional AI**: short written summaries from a model you run yourself or reach through your own API key.
- **A password lock** with an owner and a guest sign-in, for when the page is reachable from outside your computer.

## Run it

You need Python 3.8 or newer and a current browser. Nothing has to be installed.

```
git clone https://github.com/Aman07Choudhary/amadry-chart-pro.git
cd amadry-chart-pro
python3 server.py
```

Then open <http://localhost:8080>. On the first run the server makes `index.html` from `src/page.html`.
Settings are environment variables listed under `CONFIG` at the top of `server.py`; for example `PORT=9000 python3 server.py`.

Everything the server records, and every key you give it, stays in the `data/` folder next to `server.py`. That folder
is listed in `.gitignore`: do not commit it.

Developed and used on macOS. The server also starts on Linux; a few extras (spoken alerts, the launchd restart hint
in some help texts) are Mac-only. Windows is untested.

## Lock it before you share the address

Out of the box the page has **no password**: anyone who can reach the port can open it and change its settings.
That is fine on `localhost`. Before you make it reachable from other devices or the internet, lock it:

```
node tools/lock.mjs
```

You choose an owner password and, if you want one, a guest password (Node 18 or newer; no packages). The page is then
stored encrypted, and `index.html` holds only the lock screen. The passwords are typed on your own machine and are not
written anywhere.

- `node tools/lock.mjs update`: after you pull a newer version, hands the new page to the server; it is installed the
  next time the owner signs in, with the same passwords.
- `node tools/lock.mjs open`: removes the lock again.
- Passwords are changed inside the page: Settings › Change passwords.

**How the server tells visitors apart.** It was written for Tailscale. Requests that arrive through Tailscale Funnel
(a public link) are treated as public: they get the lock screen, and changing settings needs the owner's sign-in.
Requests that arrive any other way (localhost, your home network, your tailnet) are treated as your own devices and
are trusted more. The server cannot tell a visitor behind a plain port forward or a reverse proxy from one of your own
devices, so **do not expose it that way**. Use your tailnet for yourself, and Funnel plus the lock if you need a public link.

## Data sources and keys

The code reads from many outside services. None of their data is stored in this repository, and several of them
need your own account or key. **You are responsible for following each provider's terms**, including whether you may
use a source at all for your purpose. Some pages read public websites or unofficial endpoints, which can change or stop
working at any time.

| Kind | Sources the code can use |
| --- | --- |
| Crypto exchanges | Binance, Bybit, OKX, Coinbase, Hyperliquid, Deribit, Bitget |
| India | Dhan (your account and token), Fyers, NSE India's public files |
| Derivatives and positioning | CoinGlass or Coinalyze (your key), CFTC public reports |
| Futures and metals (optional, paid) | Databento, Massive, MetalCharts (your keys) |
| Macro and calendars | Yahoo Finance, FRED, BLS, EIA, the Federal Reserve, an economic calendar feed |
| News and social | public Telegram channels, RSS feeds of news sites, Stocktwits, Bluesky |
| Other | MetaTrader 5 through a small bridge script on a Windows PC, prediction markets, fear-and-greed gauges |
| AI (optional) | a local model server, or an API such as OpenRouter with your key |

Keys are entered in the page and kept on your machine in `data/`. Nothing in this repository contains a key.

## Not included

- **Pine Script through PineTS.** LuxAlgo's Vela-pinets and PineTS are licensed under AGPL-3.0, which does not fit this
  project's licence, so they are not shipped and the editor that used them is switched off. The Scripts window still
  has the project's own small Pine reader.
- **The author's private strategy tools.** The public edition is built from the author's own site with those parts
  taken out.

## Layout

```
server.py              the server: static page, proxies, recorders, the lock's gatekeeper
src/page.html          the whole page (HTML, CSS and JavaScript in one file)
src/unlock.html        the lock screen that tools/lock.mjs wraps around the encrypted page
tools/lock.mjs         lock, update and unlock
vendor/                Vela (a modified build) with its licence and notice
```

The page is one large file on purpose: it can be served, cached, encrypted and updated as a single unit.

## Licence

Apache License 2.0. See `LICENSE`, `NOTICE` and `THIRD-PARTY-NOTICES.md`.

Vela is included under the Apache License 2.0 as a modified build. Its NOTICE asks for a visible attribution wherever
its charts are shown: the page shows the name "Vela" with a link in the bar under the chart. Keep it if you change
the page.

TradingView and Pine Script are trademarks of TradingView, Inc. Vela and LuxAlgo are trademarks of LuxAlgo. This
project is not affiliated with or endorsed by them or by any data provider named above.
