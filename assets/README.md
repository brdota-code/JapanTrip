# assets

The DMZ QR code and other booking passes are **not** stored here as public
files anymore — they live in the password-protected (curtain) layer so visitors
can't see them.

**To add the DMZ QR code:** send Bruno the QR image (or GetYourGuide voucher),
or add it yourself as a data-URL under `passes.dmz.image` in
`scripts/private.source.json`, then run:

```bash
node scripts/build-private.mjs
```

That regenerates `private.js`. The QR then appears on **Seoul → Sat · Sep 6**
only after entering the unlock password.
