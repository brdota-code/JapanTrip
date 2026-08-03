# assets

Drop booking passes / QR codes here.

- **`dmz-pass.png`** — the QR code for the DMZ Insider Tour (GetYourGuide).
  Save the QR from your GetYourGuide voucher as a PNG (or JPG — just match the
  filename in `data.js`) named `dmz-pass.png` and it appears automatically on
  the **Seoul → Sat · Sep 6** page. Tapping it opens the code full-screen for
  scanning at the departure point.

To add a pass to another day, give that day a `pass` object in `data.js`:

```js
pass: {
  label: "Tour name",
  provider: "GetYourGuide",
  image: "assets/your-file.png",
  note: "Any note, e.g. departure point + time"
}
```
