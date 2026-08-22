# Swapping in your real images & videos

All placeholder graphics live in `frontend/public/images/` and are
referenced by **plain filename** in `frontend/src/data.js` — nothing is
bundled via JS `import`, so you never have to touch code to swap an asset.

## How to swap a file

1. Find the placeholder with the matching name below.
2. Delete it and drop your real file in with the **exact same filename**
   (same name, same extension — `.jpg` for photos, `.mp4` for video).
3. Refresh the dev server / rebuild. Done — no code changes.

If your real file has a different extension (e.g. `.png` instead of
`.jpg`), either re-export it to match, or update the one-line reference in
`src/data.js` (search for the filename).

## Expected filenames

| Filename | Used for |
|---|---|
| `Nighat_Farooq.jpg` | Hero portrait + About "story" image |
| `nighatlogo.jpg` | Available if you want to swap the text logo for an image (currently unused — ask if you'd like this wired in) |
| `fab1.jpg` – `fab4.jpg` | Hero photo rotation, About thumbnail, Work grid, FabStitch featured spread |
| `fabvideo.mp4` | FabStitch featured project video (autoplays muted, looped) |
| `res1.jpg` – `res4.jpg` | Hero photo rotation, Work grid, Restaurant featured spread |
| `resturant-site.jpg` | Currently unused — extra shot if you want to swap into the grid |
| `resturant-video.mp4` | Restaurant featured project video (autoplays muted, looped) |
| `war1.jpg`, `war2.jpg`, `war3.jpg`, `war5.jpg`–`war11.jpg`, `wa12.jpg` | Hero rotation, About thumbnail, Interstitial banner, Work grid, Wardrova featured spread |
| *(space reserved)* | Wardrova project video — once you export one, save it as `frontend/public/images/war-video.mp4` and set `video: asset('war-video.mp4')` on the Wardrova entry in `src/data.js` (currently `video: null`) |

## Notes

- Every placeholder is currently a plain dark-gray "stub" image/video so
  the site runs correctly out of the box — replace at your own pace,
  section by section.
- Aspect ratios in the layout are fixed by CSS (`object-cover`), so any
  image you drop in will crop to fit rather than stretch — pick crops
  that keep the important part of the shot centered.
- `war4.jpg` isn't referenced anywhere (it wasn't in your file list) — if
  you have it and want it used somewhere, just say where.
