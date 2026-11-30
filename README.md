# cozy-twakechat

## What is it

cozy-twakechat is the Twake Chat app of the Twake Workplace. Twake Chat runs at its own URL: the `chat.embedded-app-url` flag, or, without it, the chat of the organization (`chat-<orgId>.tc-apps.<domain>`). This app opens it in its place, never in a frame, a link to `#/bridge/<path>` opening that page; the flagship app opens it in its in-app browser. With standalone apps (`apps.enable-standalone-apps`), the home and the bar open the flag URL directly (`standalone` manifest). Only http(s) URLs are opened.

## Install

You can then clone the app repository and install dependencies:

```sh
$ git clone https://github.com/cozy/cozy-twakechat.git
$ cd cozy-twakechat
$ yarn install
```
