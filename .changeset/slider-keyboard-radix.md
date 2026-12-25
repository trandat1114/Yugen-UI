---
"yugen-ui": patch
---

Slider: with several thumbs, `Home` and `End` now move the focused thumb instead of the first or last one. On each key press `onValueChange` is called before `onValueCommit`, the same order as with a pointer. Both come from `@radix-ui/react-slider` 1.7 (#571).
