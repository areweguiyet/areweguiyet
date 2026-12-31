+++
title = "Screen reader notes"
description = "Projects with documentation on screen reader support or limitations"
+++

Check the version, platform and widgets you plan to use. These are starting points from project documentation. Untagged crates may also support screen readers.

- [egui](https://github.com/emilk/egui/blob/4c9460b644b27168d16fdadf646f4390aab2250f/docs/accessibility.md) uses AccessKit by default with eframe on supported native platforms. Direct integrations can opt in.
- [GTK 4](https://docs.gtk.org/gtk4/section-accessibility.html) exposes accessibility information for standard controls through GtkAccessible, including via AT-SPI on Linux. Check custom widgets separately.
- [Kas 0.17.0](https://github.com/kas-gui/kas/blob/055c79be452026f29d66cbf0c135333b22a81591/CHANGELOG.md#L5-L9) reports that this release's winit dependency breaks AccessKit support.
- [Ply 1.1.1](https://docs.rs/crate/ply-engine/1.1.1) lists the `a11y` feature, with AccessKit on desktop and a JavaScript bridge on the web.
- [Slint's winit backend](https://github.com/slint-ui/slint/blob/5d235f5fbf237c74d18c1c6af4dd1821fe46acd0/internal/backends/winit/README.md) uses AccessKit with the `accessibility` feature. Its [web guide](https://github.com/slint-ui/slint/blob/5d235f5fbf237c74d18c1c6af4dd1821fe46acd0/docs/astro/src/content/docs/guide/platforms/web.mdx) lists screen readers as unavailable on the web.
