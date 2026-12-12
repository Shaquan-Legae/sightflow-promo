# SightFlow site redesign, 12 December 2026

## Direction

An optometrist flips a lens and asks “Which is better, 1 or 2?”. The site asks a practice owner the same thing about a normal morning and a morning with SightFlow.

What it rules out: 3D scenes, AI imagery, gradients, and any panel that could belong to another kind of business.

Four heroes were drawn side by side:

- **A, chosen.** The trial-frame photo with the “Which is better?” panel over its corner. The photo and the panel make the same point, and the lenses give the hero something to do.
- **B.** The headline above a wide slit-lamp photo. The panel covered the optometrist, and the page opened on equipment instead of a patient.
- **C.** The headline set as a letter chart on navy. It shouted, and the word “FILL” alone says nothing. The scaled type moved to the money, where size means something.
- **D.** A side view of the trial frame with the photo stepping around the text. The lenses face away, so there was nothing for the lens flip to open on.

## System

The colour, spacing and type tokens are at the top of `src/styles.css`. The palette is the approved one, unchanged. `architecture.md` describes the rest.

The one repeated idea is money drawn to scale: the area of each figure matches its amount. It appears in the yearly breakdown, the ROI result and the price comparison.

## Photos

Free stock photos from Pexels.

| File in `public/images` | Source |
| --- | --- |
| `trial-frame-patient` | https://www.pexels.com/photo/man-having-a-eye-check-up-6749737/ |
| `slit-lamp-exam` | https://www.pexels.com/photo/a-man-having-an-eye-examination-6749697/ |
| `slit-lamp-close` | https://www.pexels.com/photo/a-patient-having-eye-examination-6749698/ |
| `optometrist-consult` | https://www.pexels.com/photo/woman-checking-a-patient-6749710/ |
| `trial-frame-fitting` | https://www.pexels.com/photo/man-in-optical-trial-frame-6749727/ |
| `frames-on-shelf` | https://www.pexels.com/photo/collection-of-eyeglasses-on-shelves-in-store-5766609/ |
| `fitting-glasses` | https://www.pexels.com/photo/crop-oculist-adjusting-eyeglasses-on-face-of-woman-5752308/ |
