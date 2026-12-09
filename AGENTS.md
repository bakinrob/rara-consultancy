# Architecture

- Keep the flagship platform presentation in its own section component, separate from the existing website grid, so media playback state does not affect project links or grid animation.
- Scope featured-project theme tokens to the card and its dialog to preserve the site's light editorial palette without changing other sections.
- The Statement Agent case study lives in `src/components/case-study/` and renders full-bleed inside `#work`, between the section heading and the project grid. Never name the client firm anywhere (copy, alt text, file names, image crops); it is always "a Michigan CPA firm" or "this firm". Estimates and projections stay labelled as such.
