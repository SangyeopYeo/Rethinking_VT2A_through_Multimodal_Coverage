# Comparison videos

This folder holds all the videos shown in the comparison grids on the project page.

## File-naming convention

```
public/videos/{task_slug}/{sample_id}/{display_name}.mp4
```

`display_name` matches the `display_name` field of the model in
`src/content/models/*.json` — **exactly, including case**.

Examples (current models: Ours, Mel-QCD, ThinkSound, MMAudio):

```
public/videos/vt2a/sample-1/Ours.mp4
public/videos/vt2a/sample-1/Mel-QCD.mp4
public/videos/vt2a/sample-1/ThinkSound.mp4
public/videos/vt2a/sample-1/MMAudio.mp4

public/videos/t2a/sample-2/Ours.mp4
public/videos/comprehensive/sample-3/MMAudio.mp4
```

> The `task_slug` and `sample_id` must match the values in `src/content/tasks/*.json`
> and `src/content/samples/*.json`.
>
> If you rename a model in `src/content/models/*.json`, the expected video filename
> changes accordingly — re-run a build (or the dev server picks it up). The exact
> path each cell expects is stored in `src/content/comparisons/*.json` under
> `video_path`.

## Case sensitivity

GitHub Pages serves from a Linux filesystem (case-sensitive). Make sure the file
name on disk matches the `display_name` exactly — `Ours.mp4` ≠ `ours.mp4` in
production.

## Input videos (vt2a / comprehensive only)

Some samples have an *input* silent video (the picture the model is conditioned on).
These live under `_inputs/`:

```
public/videos/_inputs/vt2a/sample-1.mp4
public/videos/_inputs/comprehensive/sample-1.mp4
```

The sample's `input_video` field in `src/content/samples/*.json` points here.

## Encoding tips

- Container: MP4 (H.264 video + AAC audio)
- Target file size: **<5 MB per clip** — GitHub repos and Pages bandwidth both matter
- Keep all clips in the same *row* at the same duration so they loop in sync
- Mute your clips at the encoder level if you want the global unmute button to control playback (it only unmutes the visible Ours row)

## Optional posters

If you want a custom poster (first frame, etc.) instead of the shared placeholder:

```
public/posters/{task_slug}/{sample_id}/{display_name}.jpg
```

Recommended: 480×270 JPG, ~30 KB.

## Renaming a model later

If you change a model's `display_name`, you have two options:

1. Rename the matching `.mp4` files on disk to match — **recommended**
2. Or edit the `video_path` of each affected cell in `src/content/comparisons/*.json` to point to the existing filename
