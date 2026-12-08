# Yugen UI components

Generated from the docs registry by `npm run skills`. 140 components; open `components/<slug>.md` for props and examples.

Labs components are experimental: their API can change in a minor release.

## Actions

- [Button](components/button.md): Button triggers a single action or event.
- [ButtonGroup](components/buttongroup.md): ButtonGroup joins adjacent buttons into one unified control for related actions.
- [CompoundButton](components/compoundbutton.md): CompoundButton is a large button with an icon and two lines of text: the main label and a description of the action.
- [Link](components/link.md): Link takes people to another page, resource or location, inline in a paragraph or on its own.
- [MenuButton](components/menubutton.md): MenuButton is a button with a trailing chevron that opens a Menu of options.
- [SplitButton](components/splitbutton.md): SplitButton offers several related actions: the main button runs the primary one, the rest live in a menu.
- [ToggleButton](components/togglebutton.md): ToggleButton has an on and an off state and turns an option on or off immediately.
- [ToggleGroup](components/togglegroup.md): ToggleGroup groups related ToggleButtons to pick one or several options.
- [Toolbar](components/toolbar.md): Toolbar groups frequently used commands into a horizontal or vertical bar navigated with the arrow keys.

## Inputs

- [Autocomplete](components/autocomplete.md): Autocomplete is a search box with suggestions: type to filter, pick a suggestion to fill it, or press Enter to search the raw query.
- [Calendar](components/calendar.md): Calendar shows a monthly grid of days to pick a single date, several dates or a date range.
- [Checkbox](components/checkbox.md): Checkbox lets people select one or more independent options from a set.
- [ColorPicker](components/colorpicker.md): ColorPicker picks any color: a saturation / brightness area, hue and opacity bars, and HEX / RGB / HSL inputs.
- [Combobox](components/combobox.md): Combobox combines a text input with a listbox: type to filter, then pick one or more options.
- [DatePicker](components/datepicker.md): DatePicker is a Fluent-style input that opens a Calendar in a popover to pick a date, shown as dd/MM/yyyy.
- [DateRangePicker · preset](components/daterangepresets.md): DateRangePicker with a list of quick range presets next to the calendar.
- [DateTimePicker](components/datetimepicker.md): DateTimePicker picks a date and a time in one popover: the calendar on top, the time field below.
- [Dropdown](components/dropdown.md): Dropdown lets people pick one option from a custom listbox that opens below the field.
- [Field](components/field.md): Field wraps an input control with its label, required marker, hint and validation message.
- [FileUpload](components/fileupload.md): FileUpload is a drop zone with a file list: pick with mouse or keyboard, drag and drop or paste; type, size and count are validated.
- [Form](components/form.md): Form checks input before it is sent and shows errors in each Field by name and in a summary at the top, with React 19 actions or react-hook-form.
- [Forms with react-hook-form + zod](components/formvalidation.md): Combine Yugen's Field, Input, Select, Checkbox, DatePicker and Button with react-hook-form + zod for fully validated, accessible forms.
- [FormattedInput](components/formattedinput.md): FormattedInput formats phone numbers, card numbers and amounts as you type, keeping the caret in place.
- [Input](components/input.md): Input lets people enter and edit a single line of text.
- [InputOTP](components/inputotp.md): InputOTP collects a one-time passcode, one character per box.
- [Label](components/label.md): Label names a control so people know what to enter or choose.
- [MonthPicker · YearPicker](components/monthpicker.md): MonthPicker and YearPicker pick a month or a year, with the same field and keyboard as DatePicker.
- [PasswordInput](components/passwordinput.md): PasswordInput is a password field with a show / hide button, a Caps Lock note and an optional strength meter.
- [RadioGroup](components/radiogroup.md): RadioGroup lets people choose exactly one option from a mutually exclusive set.
- [Rating](components/rating.md): Rating lets people score with stars; RatingDisplay shows a read-only score.
- [SearchBox](components/searchbox.md): SearchBox is an input dedicated to search, with a magnifier icon and a quick clear button.
- [Select](components/select.md): Select picks one value from a list using the browser's native select element.
- [Slider](components/slider.md): Slider picks a value (or a range) along a continuous track by dragging the thumb.
- [SpinButton](components/spinbutton.md): SpinButton lets people type a number and step it up or down with buttons or the keyboard.
- [SwatchPicker](components/swatchpicker.md): SwatchPicker lets people pick a color (or material) from a grid of swatches.
- [Switch](components/switch.md): Switch turns a setting on or off, taking effect immediately.
- [Tag](components/tag.md): Tag represents an attribute, filter or selected object; it can be dismissible or interactive.
- [TagPicker](components/tagpicker.md): TagPicker selects multiple items and shows each one as a Tag right inside the input.
- [Textarea](components/textarea.md): Textarea lets people enter and edit longer, multi-line text.
- [TimePicker](components/timepicker.md): TimePicker is a combobox-style input for picking a time from a list or typing it freely.

## Navigation

- [Breadcrumb](components/breadcrumb.md): Breadcrumb shows where you are in a hierarchy and lets you jump back to parent levels.
- [Command](components/command.md): Command is a searchable command palette for finding and running commands or navigating quickly with the keyboard.
- [ContextMenu](components/contextmenu.md): ContextMenu shows commands related to an area or element when people right-click it.
- [Menu](components/menu.md): Menu shows a list of commands or options when people interact with a button.
- [Menubar](components/menubar.md): Menubar is a persistent horizontal, desktop-style menu bar holding command groups like File, Edit, View…
- [Nav](components/nav.md): Nav is an app's vertical navigation, moving people between its main areas.
- [NavigationMenu](components/navigationmenu.md): NavigationMenu is a website header menu: links and triggers that open dropdown panels (mega menus).
- [Pagination](components/pagination.md): Pagination splits long content into pages and lets people move between them quickly.
- [Stepper](components/stepper.md): Stepper shows which step of a multi-step process people are on; Wizard pairs it with each step's content and Back / Next buttons.
- [Tabs](components/tabs.md): TabList switches between sibling content panels without leaving the page.

## Data display

- [Article](components/article.md): Article, ArticleHeader, ArticleMeta, ArticleBody and ArticleToc lay out a long Markdown post: title, author and dates, reading width and a table of contents.
- [Avatar](components/avatar.md): Avatar represents a person or entity with a photo, initials or an icon.
- [AvatarGroup](components/avatargroup.md): AvatarGroup shows a group of people or entities as avatars laid side by side, stacked, or split inside a circle.
- [Badge](components/badge.md): Badge is a visual indicator for a small piece of information: a status, a count or a category label.
- [Blog](components/blog.md): BlogCard, BlogList and BlogTagFilter build a blog index: link cards with cover, author and date, a grid with a featured post, tag filters and search.
- [Carousel](components/carousel.md): Carousel presents content one slide at a time, navigated with previous / next buttons, dots, thumbnails or the arrow keys.
- [Citation](components/citation.md): Citation adds numbered sources [1] inline in an answer; hover or focus for a quick preview of title, domain and snippet, click to open the card and link.
- [CodeBlock](components/codeblock.md): CodeBlock shows code with lightweight built-in syntax highlighting (no Prism / Shiki), line numbers, highlighted lines, diffs, wrapping and a copy button.
- [CounterBadge](components/counterbadge.md): CounterBadge shows a count (notifications, unread messages) or a dot signalling something new.
- [DataGrid](components/datagrid.md): DataGrid is an interactive data grid: sorting, row selection, resizable columns and virtualization for tens of thousands of rows.
- [DescriptionList](components/descriptionlist.md): DescriptionList shows label / value pairs: order details, a profile, a summary of settings.
- [Image](components/image.md): Image displays a picture with fit, corner radius, border and shadow options; AspectRatio keeps the frame at the right ratio.
- [Kbd](components/kbd.md): Kbd displays a key or keyboard shortcut to guide people through keyboard interactions.
- [List](components/list.md): List shows a vertical sequence of related items, keyboard navigable, with single or multiple selection.
- [Markdown](components/markdown.md): Markdown renders content written in Markdown (articles, release notes, CMS fields) with Prose typography, safely for untrusted content.
- [MessageScroller](components/messagescroller.md): MessageScroller is a conversation scroll area that sticks to the bottom for new messages, shows “N new messages” while you read older ones, and keeps your place when history loads.
- [Persona](components/persona.md): Persona pairs an Avatar (or just a presence dot) with a name and up to three lines of details about a person.
- [PresenceBadge](components/presencebadge.md): PresenceBadge shows a person's availability: available, busy, away, offline…
- [Prose](components/prose.md): Prose styles long content from Markdown or a CMS: headings, paragraphs, lists, tables, code, quotes and images on the Yugen type ramp.
- [Quote](components/quote.md): Quote shows an attributed quotation: a testimonial, an excerpt from a document or a statement in an article.
- [Stat](components/stat.md): Stat shows one key number with its change and an optional small chart.
- [StreamingMarkdown](components/streamingmarkdown.md): StreamingMarkdown renders an AI's Markdown answer as tokens arrive, without flashes of raw syntax, HTML injection or a full re-render on every word.
- [Table](components/table.md): Table arranges data in rows and columns so people can scan, compare and act on each record.
- [Text](components/text.md): Text renders type on the Fluent 2 type ramp, with presets for every role from Display to Caption2.
- [Timeline](components/timeline.md): Timeline lists events over time: an order history, an activity log, the steps a request has gone through.
- [Tree](components/tree.md): Tree shows hierarchical data as expandable / collapsible branches, like a folder tree or a navigation catalog.

## Feedback

- [AsyncContent & ErrorState](components/asynccontent.md): One place for every state of async data (idle, loading, loaded, empty, error), with skeletons that don't flicker and errors that always offer a way out.
- [Empty](components/empty.md): Empty shows a blank state when there's no data yet, with an explanation and a next step.
- [InfoLabel](components/infolabel.md): InfoLabel is a label with a small info button that opens a Popover with extra guidance for a field.
- [MessageBar](components/messagebar.md): MessageBar communicates important information about the state of the whole page or a region.
- [PageProgress](components/pageprogress.md): A thin brand-colored progress bar along the top edge: signals that the app is working during route changes or background loads without covering what you're reading.
- [ProgressBar](components/progressbar.md): ProgressBar shows the progress of a running task, with a known percentage or as indeterminate.
- [Skeleton](components/skeleton.md): Skeleton is a placeholder sketch of upcoming content that makes loading feel shorter.
- [Sonner](components/sonner.md): Sonner stacks short notifications in a corner: the newest in front, older ones behind, fanning out on hover.
- [Spinner](components/spinner.md): Spinner shows that the system is working on a task of unknown duration.
- [StatusPage & ErrorBoundary](components/statuspage.md): StatusPage is a page for HTTP errors (404, 500, 503…), being offline and new versions; ErrorBoundary shows it when its children fail.
- [Toast](components/toast.md): Toast is a short, non-blocking notification that appears in a corner of the screen and dismisses itself.

## Surfaces & overlays

- [Card](components/card.md): Card is a surface that groups information and actions about a single subject.
- [Dialog](components/dialog.md): Dialog is a modal window that asks people to confirm or provide information before continuing.
- [Drawer](components/drawer.md): Drawer is a surface that slides in from the edge of the screen, holding navigation, filters or secondary content.
- [HoverCard](components/hovercard.md): HoverCard previews the content behind a link when people point at it.
- [Popover](components/popover.md): Popover shows floating, interactive content anchored to a trigger element.
- [TeachingPopover](components/teachingpopover.md): TeachingPopover introduces a new feature or walks people through steps, right next to the related element.
- [Tooltip](components/tooltip.md): Tooltip shows brief supplementary information when people hover or focus an element.

## Layout

- [Accordion](components/accordion.md): Accordion organizes content into expandable / collapsible sections to reduce information overload.
- [AppShell](components/appshell.md): AppShell is the frame of an app: a sidebar that collapses to icons or opens as a Drawer, a header and the main content.
- [AspectRatio](components/aspectratio.md): AspectRatio keeps a frame at a fixed width-to-height ratio at any width, for video, images, banners or stories.
- [BentoGrid](components/bentogrid.md): BentoGrid arranges content cells of different sizes in a responsive grid while preserving a predictable reading order.
- [Collapsible](components/collapsible.md): Collapsible shows or hides a region with a toggle control, animating its height.
- [Divider](components/divider.md): Divider is a thin line separating groups of content, optionally with text or an icon at the start, center or end.
- [Overflow](components/overflow.md): Overflow moves items that don't fit the available width into a "…" menu button, in priority order.
- [Resizable](components/resizable.md): Resizable splits an area into panels people drag to resize or collapse / expand, horizontally or vertically.
- [ScrollArea](components/scrollarea.md): ScrollArea replaces the browser's default scrollbar with a thin Fluent-style one that appears on hover.

## Motion

- [Blur & Rotate](components/blurrotate.md): Blur goes from blurry to sharp and Rotate turns an element from -90° into place: two emphatic presence motions.
- [Collapse](components/collapse.md): Collapse smoothly expands or collapses the height (or width) of a content region.
- [Fade](components/fade.md): Fade fades an element in and out. It is the gentlest presence motion.
- [Scale](components/scale.md): Scale grows an element from 90% to full size while fading in, for small floating surfaces.
- [Slide](components/slide.md): Slide moves an element in from the start, end, top or bottom edge.
- [Stagger](components/stagger.md): Stagger reveals child elements one after another, separated by a short delay.

## Utilities

- [AriaLiveAnnouncer](components/arialive.md): AriaLiveAnnouncer and useAnnounce read dynamic announcements to screen reader users.
- [Focus management](components/focusmanagement.md): useArrowNavigationGroup and useFocusableGroup manage keyboard focus for groups of elements, like Fluent's Tabster.
- [Hooks](components/hooks.md): Nine shared hooks that Yugen UI's own components use: state, screen, storage, shortcuts and measuring.
- [Sortable](components/sortable.md): Sortable reorders lists by drag and drop or with the keyboard; every step is announced to screen readers.
- [useMediaQuery](components/usemediaquery.md): useMediaQuery tracks a CSS media query (breakpoint, dark mode, reduced motion, pointer type) and re-renders when it changes.
- [useOptimisticList](components/optimistic.md): Optimistic list updates: the UI changes the moment you click and syncs with the server in the background; on failure, exactly that change is rolled back and a toast explains why.
- [VisuallyHidden](components/visuallyhidden.md): VisuallyHidden hides content from the screen while keeping it available to screen readers.

## Yugen Labs

- [BarChart](components/barchart.md): BarChart compares magnitudes across categories with vertical columns or horizontal bars, grouped or stacked, including negative values.
- [CallSurface](components/callsurface.md): CallSurface, CallStatus and CallControls lay out a voice or video call: who is on the line, the state in words, and the controls.
- [ChatComposer](components/chatcomposer.md): ChatComposer is an auto-growing message box: Enter sends, Shift+Enter adds a new line, and Send is enabled only when there's content.
- [DonutChart](components/donutchart.md): DonutChart gives a quick part-to-whole view with up to 6 slices; the tail is grouped into “Other” and the total sits in the middle.
- [Heatmap](components/heatmap.md): Heatmap colors a row × column matrix by magnitude, for hour / day patterns, cohort comparisons or retention tables.
- [LineChart](components/linechart.md): LineChart and AreaChart show trends over time or across ordered categories, with several series on one axis.
- [LoadingOverlay & useSpinDelay](components/loading.md): Show loaders at the right moment and only over the region that is loading: no flash for fast responses, no flicker for slow ones.
- [NotificationCenter](components/notificationcenter.md): NotificationCenter is a bell with an unread count. It opens a panel of notifications grouped by day: a Popover on desktop, a bottom sheet on mobile.
- [PieChart](components/piechart.md): PieChart shows part-to-whole data with solid slices, an optional separator, legend and accessible data table.
- [PromptInput](components/promptinput.md): PromptInput is a complete prompt composer for AI assistants: auto-grows, attaches via button / drag and drop / pasted images, validates files inline, and Send turns into Stop while the model responds.
- [Questionnaire](components/questionnaire.md): Questionnaire builds surveys or multi-step forms from a config array, one question per screen or everything on one page.
- [RadarChart](components/radarchart.md): RadarChart compares several series across the same axes with polygon or circular grids, dots, fills and a toggleable legend.
- [RadialChart](components/radialchart.md): RadialChart displays gauges, tracks, partial arcs, center labels and stacked segments with lightweight SVG.
- [Reasoning](components/reasoning.md): Reasoning tucks the model's thinking into a collapsible block: “Reasoning…” with a timer while it runs, “Reasoned for 12s” when done.
- [ScatterChart](components/scatterchart.md): ScatterChart shows the relationship between two numeric measures (correlation, clusters, outliers), with bubbles and a trend line when needed.
- [Sheet](components/sheet.md): Sheet is an adaptive overlay with one API and one content: a side panel on wide screens, a draggable bottom sheet on phones.
- [Skeleton presets](components/skeletonpresets.md): Ready-made skeletons for paragraphs, avatars, cards, lists and tables, with the size, radius and spacing of the real components.
- [Sparkline & StatTile](components/sparkline.md): Sometimes the answer isn't a chart: StatTile leads with the number, plus a delta and a small trend sparkline.
- [Tour](components/tour.md): Tour walks people through the key parts of a product step by step: dims the rest, spotlights the right element and explains it with a TeachingPopover.
- [Trace](components/trace.md): Trace shows execution step by step (an AI agent calling tools, a CI pipeline, a deployment) so people see what the system is doing and why.
- [Transcript](components/transcript.md): Transcript shows the turns of a voice conversation: who spoke, when, and the reply that is still arriving.
- [VoiceAssistant](components/voiceassistant.md): VoiceAssistant puts a voice conversation on one screen: who is talking, what the assistant is doing, the wave, the transcript and the controls.
- [VoiceWave](components/voicewave.md): VoiceWave shows the audio level of a voice assistant or a call as vertical bars: flat while idle or muted, moving while listening or speaking.
- [Zoom & brush](components/chartzoom.md): brush adds an overview strip under LineChart / AreaChart to zoom into a period without losing the context of the whole series.
