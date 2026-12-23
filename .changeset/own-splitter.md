---
"yugen-ui": minor
---

**Breaking:** `react-resizable-panels` is no longer installed with `yugen-ui`; apps that import it directly add it themselves. Resizable runs on its own splitter instead (#356): same props, keys, data attributes and saved layouts, 31.3 → 17.9 kB gzip.
