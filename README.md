# freemarly - Grammarly Overlay Remover

|Before|After|
|-|-|
|![blurred](.github/images/blurred.png)|![freemarly](.github/images/freemarly.png)|

_Easily remove Grammarly's overlay interference and restore full text selection and interaction capabilities._

## Installation

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select this project folder.

## Usage

- Visit any webpage with Grammarly active (e.g., `https://www.gmail.com` or any text editor).
- The extension automatically removes Grammarly's overlay the moment you load the page.
- Text becomes fully visible and selectable and interactions work normally.

## Development

- Main files:
  - `manifest.json`: Extension configuration (Manifest v3).
  - `content.js`: Uses CSS rules to hide overlay and blocks Grammarly's event handlers to restore text selection and interactions.

## License

MIT

## Disclaimer

This extension is not affiliated with Grammarly (obviously). We just really like our freedom. Use at your own risk and discretion.
