---
"yugen-ui": major
---

**Breaking:** 1.0 removes the APIs that 0.x deprecated. `npx @yugen-ui/cli migrate` rewrites most of them; run it before upgrading, then fix what it leaves as TODO.

- Message exports without a language suffix (`dialogMessages`, `chartMessages`…): use `dialogMessagesVi` (same Vietnamese strings) or `dialogMessagesEn`. `ChartMessages` drops `increase`, `decrease` and `noChange` (StatTile reads `messages.stat`).
- YugenProvider `withToaster`: render `<Toaster />` inside the root provider.
- `dispatchToast` export: use `toast()` or `useToast().dispatchToast`. `ToastOptions.hideDismiss`: use `dismissible: false`.
- Autocomplete `emptyMessage`: use `noResultsText`. The `highlightRanges` export: use `<HighlightMatch text query />`.
- Calendar no longer forwards react-day-picker props (`classNames`, `styles`, `modifiersStyles`, `components`, `formatters`, `labels`, `numerals`, `onDayClick` and the other day handlers, `onNextClick` / `onPrevClick`, `animate`, `nonce`, `dateLib`…): use `modifiers` + `modifiersClassNames`, `className`, `locale`, `onSelect` and `onMonthChange`. The `CalendarDeprecatedProps` type is gone.
- Carousel `circular`: use `loop`. Carousel `gap="XS" | "S" | "M" | "L" | "XL"`: use `"extra-small"` … `"extra-large"`. CarouselNavContainer `prevLabel`: use `previousLabel`; its `autoplay`: use `showAutoplayToggle`.
- DatePicker `onSelectDate` and DateRangePicker `onSelectRange`: use `onValueChange` (it receives `null` when cleared). The `formatDateVi` export: use `new Intl.DateTimeFormat("vi-VN").format(date)` or the `formatDate` prop.
- Divider `vertical`: use `orientation="vertical"`. List `variant`: use `appearance`. Tree `onSelectedChange`: use `onSelectionChange`. TeachingPopoverFooter `layout`: use `orientation`.
- RatingDisplay `hideValue`: use `showValue={false}`. Stat / StatTile `size="hero"`: use `"extra-large"`. TimelineItem `intent="danger"`: use `"error"`.
- The `getOverflowGroups` export: use `useIsOverflowGroupVisible(groupId)`.
- Sheet and NotificationCenter `breakpoint` take a token only (`"lg"` … `"5xl"`), no longer a px number.
- The upper-case spacing aliases (`p-M`, `gap-SNudge`, `mt-XL`…) are gone from the theme and from `cn()`: use the numeric scale (XXS → 0.5, XS → 1, SNudge → 1.5, S → 2, MNudge → 2.5, M → 3, L → 4, XL → 5, XXL → 6, XXXL → 8).
