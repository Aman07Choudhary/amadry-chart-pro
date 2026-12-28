# Amadry Chart Pro

A trading chart and market-data desk that runs on your own computer and opens in your browser.

You start one small program; it serves one page. On that page you get live charts, order flow, options, a data hub
with about forty pages, a paper-trading account and optional AI summaries. Nothing is installed into your system,
there is no account to create with us, and your settings and keys stay on your computer.

> **Not financial advice.** This is a personal project, published as it is. It shows and ranks what the data says; it
> does not know where a market will go. Figures can be late, missing or wrong. As published, the code sends no orders
> to any broker or exchange: trading inside it happens on a paper (pretend-money) account.

---

## Start it in three steps

1. **Download.** Open the [Releases page](https://github.com/Aman07Choudhary/amadry-chart-pro/releases/latest) and
   download the zip whose name starts with `amadry-chart-pro`. (If that page shows nothing, or to get the newest
   version, press the green **Code** button on the project's main page and choose **Download ZIP**.)
2. **Unzip it** (double-click the zip). You get a folder whose name starts with `amadry-chart-pro`. Put it wherever
   you like.
3. **Double-click the start file** in that folder:

   | Your computer | Double-click |
   | --- | --- |
   | Mac | `Start.command` |
   | Windows | `Start.bat` |
   | Linux | `start.sh` (or run `./start.sh` in a terminal) |

A small window opens, and a few seconds later your browser opens the page at <http://localhost:8080>.
**Keep that small window open** while you use the page. To stop, close the window.

Next time, just double-click the start file again.

### The only thing you need: Python

The program is written in Python (version 3.8 or newer). It uses nothing else.

- **Mac:** Python usually is there already. If it is not, the start file tells you: macOS offers to install its
  "command line developer tools" (say Install), or you can get Python from <https://www.python.org/downloads/>.
- **Windows:** install Python from <https://www.python.org/downloads/> and tick **Add python.exe to PATH** in the installer.
- **Linux:** Python 3 is normally installed already.

### If the Mac refuses to open the start file

Files downloaded from the internet are checked by macOS. The first time, it may say that `Start.command` cannot be
opened. Do one of these once:

- Right-click (or Control-click) `Start.command`, choose **Open**, then **Open** again.
- On newer macOS: open **System Settings › Privacy & Security**, scroll down, and press **Open Anyway**.

### Other ways to start

```
git clone https://github.com/Aman07Choudhary/amadry-chart-pro.git
cd amadry-chart-pro
python3 server.py          # then open http://localhost:8080 yourself
```

A different port: `PORT=9000 python3 server.py` (the start files read `PORT` too). More settings are listed under
`CONFIG` at the top of `server.py`.

---

## What you get

**One bar, a home page, and a design lit by the market.** The same bar stands at the top of every screen (the bar at the
bottom on a phone): Home, Chart, and menus that hold every page and tool, each with a line saying what it shows; then your
market with its live price, search, alerts and Settings. The home page opens with one sentence, such as "Bitcoin is at
48,683, up 3.89% today", the line of the day, your markets with live prices, the pages you starred, today's calendar and
news, a market map, the bots and your alerts. The soft glow behind every screen follows the market on your chart: green
while it is up on the day, red while it is down (Settings › Appearance › Market light switches that off).

Dark and light, by hand or following your device, and five accent colours (Violet, Ocean, Gold, Rose, Graphite) under
Settings › Appearance › Accent. The mark in the bar and in the browser's tab can be changed there too (Icon). Settings ›
Appearance › Look switches to the earlier looks (Previous, Aurora, Original) at any time.

**The chart.** Drawn by [Vela](https://velacharts.dev), LuxAlgo's open-source charting library: several charts side by
side, drawing tools, indicators, replay. Live crypto prices come from Binance, Bybit, OKX, Coinbase, Hyperliquid and
Deribit with no account. Vela is the chart engine every browser starts with; the original built-in engine can be chosen
under Settings › Chart › Chart engine. Both stand on the same screen: the drawing tools on the left, one bar over the
chart, one bar under it, the side panel and its icons on the right.

**Several charts, each with every layer.** The square over the chart shows the layouts as pictures: one, two, three, four
or six charts of the same size, or one large chart with two or three small ones beside or under it. Each chart draws the
layers you switched on for its own market and timeframe: day breaks, sessions, order walls, limit orders, taker levels,
big trades, footprint, the calendar, your indicators, and its part of the Delta strip under the charts. The layers reach
as far back as you scroll. A change of market or timeframe stays in its own chart, and a reload brings every chart back
as it was. Each chart beside the selected one has a small helper in the background; *The layers of the selected chart* in the
Layout menu switches that off if your computer is slow. All charts of the page share one live connection for prices and
one for order books, because some browsers (Safari) allow only a few at a time.

**Right click on the chart** (on a phone or tablet: hold your finger still). The menu knows the price under the pointer:
an alert there, a practice order there, a line or a note, the price in the middle, this chart alone, only the chart,
layers, templates, a picture. On a drawing it offers what can be done with that drawing.

**Drawing tools by name.** The small corner of a tool button opens its whole group with a search that looks through all
102 tools (Alt+D from the keyboard). A drawing's bar sets alerts at its price, copies it, and opens a practice trade from
a long or short position. Drag that bar by its dots and it stays where you drop it, for every drawing and after a reload;
a double click on the dots lets it go beside the drawing again. The window with a drawing's settings keeps its place too.

**Copy, paste, make a copy**, for drawings and for indicators. Right click a drawing (on a phone hold your finger on it), use
its bar, or press Ctrl C, Ctrl V and Ctrl D (⌘ on a Mac). Paste puts it at the pointer, on this chart, another chart or another
market. Several chosen drawings go together. An indicator has the button in its line on the chart and in the window
Indicators: copy it, put one more on this chart, or put it on all charts, with its length and its colours.

**What a drawing can show.** Rectangles run on to the left or right edge, with a middle line, quarter lines, and the
text above, in or under the box, left, centre or right. Lines run on to either side, get arrows, and show the figures
you pick: price, per cent, ticks, candles, time, angle, distance. Channels and pitchforks have levels of their own, a
regression has its own distances, a VWAP two more bands, and the value area of a volume profile can run on. Fib numbers
stand where you want them, also as per cent. A long or short position works out its size from your account, the risk you
accept and the size of a lot. What you choose is there again for the next drawing of that tool.

**A drawing belongs to its market.** A line drawn on gold stays on gold. It is there again when you open the market, on
every chart of that market, and on your other devices. Settings › Chart › Drawings switches to the old way, where a drawing
stays on the chart whatever its market is.

**The settings of a drawing** stand on a few short pages: Levels, Look, Text and More. For a Fib retracement: ready-made
sets as pictures, every level as a card with its colour, its number and a tick, all on or off, in order, coloured in one go.
Templates show the colours they bring, and the bar of a drawing begins with them: point at one and the drawing shows it. On
a phone the settings come up from below and the chart stays in sight above them.

**Indicators in one window** (the line sign over the chart, or the key /): the 106 indicators of the chart library and
68 more of this project: tools for ICT and smart money, price action, volume profiles, options, and rule-based
strategies with a back test on the loaded candles (these stand in Layers). Each has a small picture and a sentence that
says what it tells. Search by name or by what it should show, keep favourites, or put a ready set of three on at once.
In an indicator's settings *Quick choice* has the usual numbers and *Make standard* lets every new one start with yours.

The project's own quick studies (EMA 20, 50 and 200, Bollinger Bands, VWAP, chart patterns, absorption) are a group in the
same window. Strategies have a page of their own in Layers, with a picture and a line for each.

**The list of what is on.** At the top left of every chart stands everything that is switched on there: indicators, layers,
studies and strategies. Point at one: the eye hides it, the gear opens its settings, the cross takes it off. The arrow folds
the list to a number, each chart has its own list, and a phone shows it as a small sign that opens the list from below.

**The market search** (the market's name over the chart, or just type on the chart) shows prices, the markets you used last,
an exchange to choose, and a small chart of the marked market. It finds option contracts by name: `nifty 26000 ce`,
`banknifty 5 jan 59000 pe`, and with their day also expired ones: `nifty 22 dec 26000 ce`. The tab Options has every expiry
and strike with both prices. India's markets need your own Dhan or Fyers connection, option contracts the one with Dhan.

**The price scale.** Drag it to stretch the prices. A double press puts the price in the middle of the height and the newest
candle at 80% of the width; Settings › Chart › Price scale has three other places. While you look at older candles a double
press only fits them to the height and stays where you are. The button A beside the scale fits the candles again. The thin
line at its edge runs from today's low to today's high, and the tag at the pointer says how far a price is from now.

**More room.** The double arrow at the foot of the drawing tools (or Alt+B) folds the whole bar away. The button *Tools* at
the bottom left brings it back, and on a computer the bar slides out when the pointer touches the left edge.

**Alerts** ring when the price touches a level, or when a candle closes over or under it (5 and 15 minutes, 1 and 4 hours, a
day), once or at every candle: a spike through the level then does not ring. The bell in the bar of a drawing puts the alert
on the drawing itself. On a trend line, a ray or a channel it goes along with the line and follows when you move it; on a
Fib or a box you choose the line; on a long or short position one press covers entry, stop and target. While the page is
closed the program goes on watching the ones on Binance markets and writes to you on Telegram, if you linked a bot. The
others ring while the page is open.

**Undo and redo** stand in the bar over the chart at every window size, and as two arrows over the chart on a phone while
you draw. Ctrl Z and Ctrl Y work everywhere on the page, and a message offers Undo when drawings are removed.

**Icons that answer the pointer.** Point at an icon at the right side, in the drawing tools, in the quick bar or in the
bars at the top: it grows a little and its name comes up beside it with a line on what it does. The strip
at the right shows only icons, so the chart has the room (Settings › Appearance › Names at the right side brings the words
back; on a touch screen they are always there). What you choose slides to its place, menus grow out of their button, dark
and light change in a circle, and a quiet light follows the pointer. Settings › Appearance: *Icons grow under the pointer*
(soft, more, a lot, off) and *Animations* (off stops all of it). A device that asks for less motion gets it by itself.

**What moves, and how to stop it.** The cards of a page come in one after the other, bars and lines draw themselves, and a
figure that changes rolls to the new one. On the chart a market opens from its price, a small ring shows that the price
moved, a wave marks a big order or a liquidation where it was traded, and a light runs along an alert when you set it and
when it goes off. While a market loads, the chart shows quiet candles with its name; if it cannot load, a card in the middle
says why, with *Try again*. Settings › Appearance has a switch for pages and windows and one for the chart; *Animations* off
stops both.

**Tools.** The Tools button under the chart, the bar at the top and the search (Ctrl K) open: Bloomberg Radio (with a sleep
timer), chess, quotes, sounds and alerts, the calculator, paper trading, statistics, volatility, the market drivers, data
and options, centring the price and keeping the screen awake. The calculator works out a trade's size from your account,
the share of it you accept to lose, entry and stop, and what a trade would bring after fees; it takes prices from the
chart with a click. It is arithmetic, not advice.

**One Settings window.** The ⚙ button (or Alt+S) opens Settings: the groups at the left (Favourites, Appearance, Chart,
Layers, Options, Liquidations, Auto tools, News, AI and alerts, Data, System, and Vela's own settings under Chart
library) and one page at a time at the right, with chips that jump to its parts. Every setting has a short name and one
line; the small i opens the long note. A search box looks through all of them, and a star beside a setting keeps it under
Favourites.

**Layers, each with a drawing of what it does.** What is drawn on the chart, in one sheet: every layer with a small picture,
a plain name and one sentence, in six groups that ask the question they answer ("Where are big buyers and sellers
waiting?"). Point at a layer (hold it on a phone) and the chart shows it alone while the rest turns pale. *Adjust* under a
layer changes what can be changed about it, in words. Ready-made sets, also as pictures: Clean, Option levels, Order flow,
Liquidations, Everything, and one of your own. Ctrl K finds a layer by its name from anywhere and switches it.

**How it looks: styles to choose from.** The second side of the Layers sheet. Seven kinds of things, 36 looks, each with a
small picture: trading sessions (glass, boxes, columns, ribbon, high and low, corners, opening line), days and weeks, news,
lines of walls and levels, labels, circles of big trades, and volume by price. Point at one (hold it on a phone) and the
chart shows it; press it and it stays. Four ready-made styles change all of them at once: Glass, Quiet, Classic, Neon.
Besides Sydney, Tokyo, India, London and New York there are Hong Kong, Frankfurt, MCX and COMEX gold, the hours London and
New York share, the Asian range, and the openings of London and New York, each with its hours in your own time.

**Bought and sold per strike on NIFTY and BANKNIFTY.** The option profile's Trade flow, Net flow and "Four bars per
strike" views count real buys and sells on Deribit. NSE publishes no trade side, so for NIFTY and BANKNIFTY the server
estimates it: it reads the option chain once a minute and splits each strike's traded volume into bought and sold by
where the last price sat between the best bid and ask, and by how far the premium moved beyond what the index move
explains. The titles say "estimated". It needs the Dhan box ticked so the server can read the chain.

**Indicator panes under the chart.** RSI, MACD and the other pane indicators, and the Delta pane, sit in a strip under
the Vela chart. Each pane's top edge is a handle: drag it to make the pane taller or smaller, double-click to put it
back. The strip keeps its height while the mouse moves.

**US oil numbers from the EIA's weekly tables.** The Oil page reads the Weekly Petroleum Status Report in the form the
EIA publishes since 9 December 2026 (stocks, production, demand, refinery use, imports by country). The EIA no longer
publishes a year-ago column for most lines; those cells fill in from the EIA's series pages when they can be read, or
from the program's own record of weeks once it is a year long. With a free EIA key the page adds a five-year comparison,
the world balance and the year-ago column from the EIA's data service; without one, commercial crude is still compared
with its five-year range. When the EIA refuses a request the page says whether it refused the key or the request.

**Second charts.** 5s, 10s, 15s, 30s and second sizes of your own, for Binance markets (crypto and its gold, oil and
share contracts alike) and for Deribit. The program on your computer keeps the seconds of every market you open for 90
days and hands them to every chart: the last day stands on the chart at once, beside other charts, on your other devices
and after a reload, and the days before come as you scroll back or go to a date. Binance markets are also filled back to
90 days by themselves, about an hour for each; Deribit's grow from the day you first open them. *Data hub › History*
says what is saved and how much room it takes (all markets together stay below 4 GB). The page keeps count of Binance's
request allowance for your internet address and leaves room for the other programs that use it. The live order book
keeps its place on quiet markets too, and a book stream that has gone silent is checked and opened again, in the page
and in the server.

**Go to date** (Alt+G, or the calendar sign in the bar under the chart). A month at a glance, a press on its name for all
twelve, quick jumps with the day they lead to, and a field that reads what you type: 12 mar, 2025-03-12, mar 2025.

**Go to a price** (Alt+Shift+G, or the ring beside the calendar sign; on a phone under More). Type a price (48,130 or 48.1k)
and the chart goes to the last time the market was there. It marks the candle and says when that was, from which side the
price came and how many candles it stayed. *Earlier* and *Later* go through the other times. When the price is not in the
candles on the chart, the daily candles of the market name the day, and the way back to it is loaded.

**Back by your own step.** At the bottom right of every chart an arrow goes back by 4 hours, or by a step you choose: 5
minutes to a week, one screen, or any number of seconds, minutes, hours, days, weeks or candles. Hold it to keep going; older
candles come by themselves. An arrow forward and *Now* appear while older candles are on the screen. Page Up, Page Down and End
do the same from the keyboard, and Settings › Chart › Moving in time can take the arrows off the chart.

**Two sets of drawing tools, one chart.** Vela has its own drawing tools. Drawings made with the original engine's tools
are kept per symbol and shown on the Vela chart too: click one there to select it, drag it, and remove, hide or lock it
from the bar that appears. Settings › Chart › Drawings lists what is kept for the symbol.

**Order flow.** Who is being forced out and where the big orders are: Liquidations, Long / Short, Big orders, Whales,
Order book, Liquidity, Tape, Market orders over seven days, and a view across all exchanges. On the chart: footprint,
volume profiles and a liquidation heatmap. The program keeps recording while the page is closed.

**Options.**
- *Options* and *Option walls*: Bitcoin options from Deribit.
- *Option analysis*: open interest, volatility, gamma, every expiry, and who holds the positions, for Indian indices
  (NIFTY, BANK NIFTY, FIN NIFTY, MIDCAP SELECT, NEXT 50, SENSEX, BANKEX) and MCX commodities. Needs your own Dhan account.
- *Best option*: for a view and a holding time, which option costs least to hold.
- *Strategy builder*: several options and the future of an index or MCX commodity as one position. Say what you expect (it
  rises, it falls, a big move, it stays calm) and take one of 15 ready strategies, or add up to eight parts yourself. It
  shows the largest gain and loss, the break-evens, the chance of a gain, and a picture of the result at the expiry and on
  any day before, with sliders for the day and the volatility. It is a calculator and sends no order.
- *Option OI flow*: in the right panel of an Indian market, how much option open interest was added and removed over
  5 minutes to 24 hours and since yesterday's close: the contracts with the most calls and puts added and removed, each
  with its premium and its change, labelled long build-up, writing, short covering or long unwinding; a list of every
  contract that changed; and a chart of the session. It refreshes by itself while the page is open.
- *Premium filter*: leaves out options whose premium is too small to matter (under 2, 5, 10 or 20% of the
  at-the-money premium, or under a price you set), however much open interest they hold. It sits at the top of the
  Option OI flow panel, and in the Walls panel, Option analysis and Settings › Options. Walls, the profile's bars, the flow
  and the put / call ratio then use only the options left; max pain and gamma still count every strike.
- *Option history*: Dhan's expired-options data, up to five years back: premium, IV, open interest and volume of a strike
  that follows the money, a time-decay study, IV history, a CSV download, and an archive kept on your own computer so
  each month is downloaded once. Needs Dhan's Data APIs plan.
- *Expired options*: the chart of one contract that is over. Choose the market, the month and the expiry; every strike of the
  last week stands there with small pictures of how the call and the put went, and a press opens the whole contract as a
  chart. Dhan keeps these only near the price: ten strikes each side in the last week of an index, three each side otherwise,
  NSE and BSE only. Needs Dhan's Data APIs plan.
- *Market movers*, *Dhan news* and *Technicals*: Dhan's ranked lists, its headlines with sentiment, and its indicator
  values and pivots, plus a share's fundamentals. These need Dhan's "Data APIs for Pro Traders" plan.

**Dhan account and live feeds.** These use your own Dhan account too.
- *My Dhan*: your account, read only: funds, positions, holdings, today's orders and trades, trade history with each
  trade's charges, the ledger, your US account, and a margin calculator for index and MCX futures. It never places,
  changes or cancels an order, and it does not change the kill switch or any other setting.
- *US stocks*: live US stock prices from Dhan's Global Stocks feed for a watchlist you choose (price, change, volume,
  day and 52-week range).
- *Closing auction*: NSE's closing auction while it runs (about 3:30 to 3:40 pm India time): where each F&O stock would
  close, which side is heavier, and the five price levels. Needs the "Data APIs for Pro Traders" plan.

**Indian markets on every page.** On a chart of NIFTY, a share or an MCX commodity the pages of the Data hub show that market:
every option expiry side by side, option walls, the futures with premium, open interest and whether the day was a long or
short build-up, the open interest that came and went, Dhan's order book, and who holds NSE's index futures. For gold, silver,
crude oil and natural gas a card compares MCX with the world price in rupees, with the import duty (you can change it). Where
Dhan has no data the page says so and offers the pages that help. Needs your own Dhan account.

**Markets and macro.** Markets, Futures curves, Derivatives, ETF flows, Gold · S&P · Gas, Oil, COMEX & NYMEX,
Prediction markets, Trending.

**Numbers.** Statistics (how far a market usually moves by day, session and hour), Volatility, Quant, History.

**Outlook.** Briefing, Outlooks and Pro Plan: the facts gathered into one view, with an optional written summary from
an AI model that you run yourself or reach with your own key. One switch turns all AI off.

**News and lists.** Calendar, News sources, Telegram channels, Watchlist, Alerts.

**Journal.** Write your trades down and see what works. By hand, from a long or short position on the chart, from the paper
account, from a CSV file, or from your trade history at Dhan with its charges. The page adds them up: the curve, how often
you win, what a trade is worth on average, the deepest fall, a calendar with every day and week, and results by setup,
market, session, weekday, holding time and mistakes. Dollars and rupees are kept apart.

**Trading tools.** Paper trading, a Strategy Tester that runs on the candles you have loaded, bots that trade the paper
account, a Pro view with the chart and smart widgets side by side, and calculators.

**Scripts.** A day divider and a small reader for simple Pine Script indicators.

**On a phone** both chart engines have the same screen: the chart on top, your timeframes and Trade, one bar for the market,
the timeframe, drawing, layers and more, and five tabs. Turn the phone on its side and the tabs move to the left edge, so
the chart keeps the height.

Everything is listed inside the page: the menus of the bar at the top hold every page and tool. **Search** (Ctrl K, ⌘ K
on a Mac) finds pages, markets, layers, indicators, drawing tools, panels and settings, and can show one kind of them at
a time. It also takes sentences, and so does the AI chat: "turn off the sessions", "where is the volume profile". You
get the name of the setting, whether it is on, its switch and the way to it. This part needs no AI model. **Help**
(under Tools) starts with the things people come to do, and the **?** key shows the keyboard shortcuts.

---

## Good to know

- **Your data stays with you.** What the program records, your settings and every key you enter are kept in the `data`
  folder next to `server.py`. Nothing is sent to the author.
- **Safety copies.** Once a day the program puts a copy of your drawings, layouts, notes, journal and settings aside, in
  `data/backups`: three weeks of days and half a year of weeks. Settings › System › Safety copies brings back what you
  choose. The same page shows how much room the program's data takes.
- **Keys and accounts.** The crypto charts work straight away. Some pages need your own account or key; they say so on
  the page and show where to connect (for example the Indian option pages ask for your Dhan connection).
- **Mac first.** It was built and used on a Mac. It also starts on Linux. On Windows it has not been tested yet: the
  start file is there, but some parts may not work.
- **Log file.** When you use a start file, the program's messages go to `server.log` in the folder. If something does
  not work, look at the last lines there.

### Updating to a newer version

1. Download the new release and unzip it.
2. Move your `data` folder from the old folder into the new one (it holds your settings, keys and recordings).
3. Start the new one.

### If something does not work

| What you see | What to do |
| --- | --- |
| "Python 3.8 or newer is needed" | Install Python (see above) and start again. |
| "Port 8080 is used by another program" | Close the other program, or use another port: `PORT=9000 ./start.sh`. |
| The browser did not open | Open <http://localhost:8080> yourself. |
| The page opens but the chart stays empty | The computer cannot reach the exchange. Check your internet connection, VPN or firewall. |
| A page says it needs a key or connection | That source needs your own account; follow the button on that page. |
| Bots on the Mac stop about half a minute after every start | The bots run in a hidden Chrome that the server starts. On macOS 27, a copy of an app that has no window counts as that app running in the background, and macOS closes it about 30 seconds after it starts when the app is not allowed to do that. Open **System Settings › General › Login Items & Extensions** and switch **Google Chrome** on under **Background App Activity**; if macOS asks whether Google Chrome may keep running in the background, allow it. After three such endings in a row the bots' line in the Bot tab says this itself. For any other ending, `data/runner_exits.json` keeps how each one ended: how long it ran, its exit code or signal and its last lines. Nothing in that file leaves your computer. |

---

## Keep it private

There is no password on the page. Use it on your own computer, or reach it from your other devices over a private
network that only you are on (for example [Tailscale](https://tailscale.com)).

**Do not put it on the open internet** (no port forwarding, no public hosting). Anyone who can reach it can see
everything it shows, and a visitor that the program takes for one of your own devices can change its settings and
make it act with the keys you entered.

---

## Data sources

The code reads from many outside services. None of their data is stored in this repository, and several of them need
your own account or key. **You are responsible for following each provider's terms**, including whether you may use a
source at all for your purpose. Some pages read public websites or unofficial endpoints, which can change or stop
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

---

## For developers

```
Start.command / Start.bat / start.sh    one-click start for Mac / Windows / Linux
server.py              the program: serves the page, proxies data, records history
src/page.html          the whole page (HTML, CSS and JavaScript in one file)
tools/start.py         what the start files run: starts server.py, waits, opens the browser
vendor/                Vela (a modified build) with its licence and notice
```

On the first run the program makes `index.html` from `src/page.html`. `index.html`, `data/` and `server.log` are made
on your machine and are listed in `.gitignore`. The page is one large file on purpose: it can be served, cached and
updated as a single unit.

The hidden Chrome for the bots on the Mac is started in one of six ways, tried in turn; the one that stays up for five
minutes is remembered in `data/runner_launch.json`. To try another way without changing the program, write
`data/runner_try.json`, for example `{"apply": 1, "ways": [{"name": "x1", "add": ["--disable-gpu"], "session": "same", "v": 1}]}`.
Each entry is checked before it is used: no debugging port, no switch that weakens Chrome's sandbox or web security, and
the Chrome stays hidden and on the bots' own profile. `"syslog": true` in that file also asks macOS for its own log
lines about that Chrome, at its early endings and 45 seconds after each start: only lines of loginwindow, launchservicesd,
launchd, the kernel and the background-task keeper that name Google Chrome or that Chrome's process number, and that
Chrome's own lines about being registered or quit. They are kept in `data/runner_exits.json` and `data/runner_look.json`.
It is off unless you write it.

## Licence

Apache License 2.0. See `LICENSE`, `NOTICE` and `THIRD-PARTY-NOTICES.md`.

Vela is included under the Apache License 2.0 as a modified build. Its NOTICE asks for a visible attribution wherever
its charts are shown: the page shows the name "Vela" with a link under the chart. Keep it if you change the page.

TradingView and Pine Script are trademarks of TradingView, Inc. Vela and LuxAlgo are trademarks of LuxAlgo. This
project is not affiliated with or endorsed by them or by any data provider named above.
