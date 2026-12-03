# Command

Command is a searchable command palette for finding and running commands or navigating quickly with the keyboard.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/command

Built on cmdk: typing filters and ranks items by match, the up / down arrows move the selection and Enter runs it. Made of CommandInput, CommandList, CommandEmpty, CommandGroup (group heading), CommandItem, CommandShortcut and CommandSeparator. CommandDialog puts the palette in a Dialog, usually opened with Ctrl/⌘ + K.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Command, CommandDialog, CommandInput, CommandList, CommandEmpty,
  CommandGroup, CommandItem, CommandShortcut, CommandSeparator,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Command, CommandDialog, CommandInput, CommandList, CommandEmpty,
  CommandGroup, CommandItem, CommandShortcut, CommandSeparator,
} from "@/components/ui";
```

## Do

- Group commands by context with clear headings.
- Show shortcuts with CommandShortcut so people remember them.
- Always include CommandEmpty so there is feedback when nothing matches.

## Don't

- Don't use Command in place of a search for page content (long results, pagination).
- Don't add several different shortcuts that open command palettes in one app.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Command.label` | `string` | — | Hidden label for screen readers. |
| `Command.shouldFilter / filter` | `boolean / (value, search, keywords?) => number` | `true` | Turns off automatic filtering, or provides your own scoring function. |
| `Command.value / onValueChange` | `string` | — | Highlighted item (controlled). |
| `Command.loop` | `boolean` | `false` | Arrow keys wrap between the first and last item. |
| `CommandInput.value / onValueChange` | `string` | — | Search string (controlled). |
| `CommandGroup.heading` | `ReactNode` | — | Group heading (caption1 semibold, foreground-3). |
| `CommandItem.value / keywords / onSelect / disabled / icon` | `string / string[] / (value) => void / boolean / ReactNode` | — | Filter value, extra keywords, selection handler, disabled state, icon. |
| `CommandDialog.open / onOpenChange / title` | `boolean / (open) => void / string` | `— / — / "Command palette"` | Dialog state; title is hidden and read by screen readers. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Command

```tsx
<Command className="w-80 shadow-16">
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem icon={<CalendarLtr20Regular />}>Calendar</CommandItem>
      <CommandItem icon={<Emoji20Regular />}>Search emoji</CommandItem>
      <CommandItem icon={<Calculator20Regular />}>Calculator</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

### Groups, shortcuts & separator

Type to filter; disabled items are skipped during navigation.

```tsx
<Command className="w-96 shadow-16">
  <CommandInput placeholder="Search…" />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem icon={<CalendarLtr20Regular />}>Calendar</CommandItem>
      <CommandItem icon={<Emoji20Regular />}>Search emoji</CommandItem>
      <CommandItem icon={<Calculator20Regular />} disabled>Calculator</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem icon={<Person20Regular />}>
        Profile
        <CommandShortcut>Ctrl+P</CommandShortcut>
      </CommandItem>
      <CommandItem icon={<Mail20Regular />}>
        Mail
        <CommandShortcut>Ctrl+B</CommandShortcut>
      </CommandItem>
      <CommandItem icon={<Settings20Regular />}>
        Settings
        <CommandShortcut>Ctrl+S</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

### CommandDialog (Ctrl/⌘ + K)

Press Ctrl + K (⌘ + K on macOS) or click the button to open it; Esc closes it.

```tsx
const [open, setOpen] = useState(false);

useEffect(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setOpen((o) => !o);
    }
  };
  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}, []);

<>
  <Button icon={<Search20Regular />} onClick={() => setOpen(true)}>
    Open command palette
    <KbdGroup className="ms-1">
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  </Button>
  <CommandDialog open={open} onOpenChange={setOpen}>
    <CommandInput placeholder="Type a command or search…" />
    <CommandList>
      <CommandEmpty>No results.</CommandEmpty>
      <CommandGroup heading="Navigation">
        <CommandItem icon={<Home20Regular />} onSelect={() => setOpen(false)}>Home</CommandItem>
        <CommandItem icon={<Document20Regular />} onSelect={() => setOpen(false)}>Documents</CommandItem>
        <CommandItem icon={<Settings20Regular />} onSelect={() => setOpen(false)}>Settings</CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Appearance">
        <CommandItem icon={<WeatherSunny20Regular />} onSelect={() => setOpen(false)}>Light mode</CommandItem>
        <CommandItem icon={<WeatherMoon20Regular />} onSelect={() => setOpen(false)}>Dark mode</CommandItem>
      </CommandGroup>
    </CommandList>
  </CommandDialog>
</>
```
