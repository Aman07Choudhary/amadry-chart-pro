# Third-party notices

Amadry Chart Pro is licensed under the Apache License 2.0 (see `LICENSE` and `NOTICE`).
This file lists what comes from other people, and what is only *used* at run time.

## Included in this repository

### Vela (charting library) — Apache License 2.0

- File: `vendor/vela-0.11.7.1.min.js`. Copyright (c) 2026 LuxAlgo.
- Project: <https://velacharts.dev> · Source: <https://github.com/LuxAlgo/Vela>
- Licence text: `vendor/VELA-LICENSE.txt`. Attribution notice: `vendor/VELA-NOTICE.txt` (repeated in `NOTICE`).
- This is a **modified** build of `@luxalgo/vela` 0.11.7: the package was bundled into one browser script and a few
  hooks for the host page were added. The list is at the top of the file.
- Vela's NOTICE requires a visible attribution wherever its charts are shown. The page shows the name "Vela" with a
  link to the project page in the bar under the chart. Do not remove it without putting Vela's own mark back.

### Parts of other projects inside Vela

Vela is built with `@luxalgo/vela-ui` (Copyright (c) 2026 LuxAlgo, Apache License 2.0) and with small parts of these
projects. They are inside `vendor/vela-0.11.7.1.min.js` as well:

- **Zag** (`@zag-js/*`), <https://github.com/chakra-ui/zag>. MIT License, Copyright (c) 2021 Chakra UI
- **Floating UI** (`@floating-ui/core`, `/dom`, `/utils`), <https://github.com/floating-ui/floating-ui>. MIT License,
  Copyright (c) 2021-present Floating UI contributors
- **proxy-compare**, <https://github.com/dai-shi/proxy-compare>. MIT License, Copyright (c) 2020 Daishi Kato
- **@internationalized/number**, <https://github.com/adobe/react-spectrum>. Apache License 2.0, Copyright 2020 Adobe. All
  rights reserved. (The text of that licence is the one in `LICENSE`.)

The MIT License, which covers the first three with the copyright lines above:

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

### Anek Latin (typeface) — SIL Open Font License 1.1

- Copyright 2021 The Anek Project Authors (Ek Type). Source: <https://github.com/EkType/Anek>
- Licence text: `vendor/ANEK-LATIN-OFL.txt`; it is also written next to the font inside `src/page.html`.
- The Latin part of the family is embedded in `src/page.html`, for headings and figures, together with a narrower cut made
  from it for the labels on the chart ("Anek Chart"). `server.py` holds a small part of it for the sign-in page. These
  copies stay under the Open Font License.

### StrixCharts — MIT License (credit)

Some order-flow features (using Binance's public trade archive for past days, day volume profiles) follow ideas from
StrixCharts, an open-source order-flow chart for Binance futures. They were written anew for this project. The credit
and the licence notice are kept here in case any part is considered derived from it:

    MIT License

    Copyright (c) 2026 Strix Systems

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

## Loaded or contacted at run time

These are not part of the repository. Each has its own terms, which apply to whoever runs the software.

- **TradingView widgets.** One panel can show TradingView's embeddable chart widget, which the browser loads from
  tradingview.com under TradingView's own terms.
- **Fonts.** The page brings its own typeface. Some of the earlier looks and panel styles ask Google Fonts for theirs;
  none of those are stored here.
- **Market data, news and AI services.** The server and the page read from exchanges, brokers, data vendors, public
  websites and feeds (the README lists them). No data from them is stored in this repository. You need your own
  accounts and keys where a service asks for them, and you are responsible for following each provider's terms.

## Trademarks

TradingView and Pine Script are trademarks of TradingView, Inc. Vela and LuxAlgo are trademarks of LuxAlgo. Other
names belong to their owners. This project is not affiliated with, endorsed by or sponsored by any of them.
