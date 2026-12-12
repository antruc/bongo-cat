<img src="android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png" width="96" alt="Bongo Cat app icon">

# Bongo Cat

Play 18 instruments and sounds with Bongo Cat on Android: bongos, piano,
marimba, ukulele, harp, drums and more.

**[Get it on Google Play](https://play.google.com/store/apps/details?id=bmf.bongo.cat)**

- Works offline and does not request internet access
- No ads, no analytics, no data collection
- Android 8.1 or newer

## Development

Built with plain JavaScript, [Vite](https://vite.dev) and
[Capacitor](https://capacitorjs.com). Requires [Bun](https://bun.sh).

```bash
bun install
bun run dev     # open in the browser
bun run test
bun run lint
```

## Build for Android

Also requires Node.js 24+ and Android Studio 2026.1.4+.

```bash
bun run deploy   # build the web app and copy it to android/
bun run android  # run on a connected device
bun run open     # or open the project in Android Studio
```

## Release

1. Update `version` in `package.json`.
2. Update `versionName` and raise `versionCode` in `android/app/build.gradle`.
3. Run `bun run deploy`.
4. In Android Studio, use **Build > Generate Signed App Bundle**.

## Credits

- Bongo Cat character: originally drawn by [StrayRogue](https://x.com/StrayRogue)
- Audio playback: [lowLag.js](https://github.com/kirkjerk/lowLagAudio) by kirkjerk

## License

Copyright © 2018 Antruc

Licensed under [GPL-3.0-only](LICENSE): version 3 of the GNU General Public
License, with no later versions.
