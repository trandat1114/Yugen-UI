# Composition

Part names follow Fluent 2, not shadcn/ui. When unsure, open `references/components/<slug>.md`: its examples show the
full structure.

## Button

`appearance`: `primary` (one main action per area), `secondary` (default), `outline`, `subtle`, `transparent`,
`danger`. `size`: `small | medium | large`. Icons go in the `icon` prop, not in the children. An icon-only button needs
`aria-label`, and usually a tooltip.

Incorrect:

```tsx
<Button variant="destructive" size="sm"><Trash2 className="mr-2 h-4 w-4" />Delete</Button>
<Button variant="ghost" size="icon"><MoreHorizontal /></Button>
<Button disabled={saving}>{saving ? <Spinner /> : "Save"}</Button>
```

Correct:

```tsx
<Button appearance="danger" size="small" icon={<Delete20Regular />}>Delete</Button>
<SimpleTooltip content="More actions">
  <Button appearance="subtle" icon={<MoreHorizontal20Regular />} aria-label="More actions" />
</SimpleTooltip>
<Button appearance="primary" loading={saving} loadingText="Saving…">Save</Button>
```

## Dialog

`Dialog` › `DialogTrigger asChild` › `DialogSurface` › `DialogTitle`, `DialogDescription`, `DialogContent` (the body),
`DialogActions` (buttons). Every dialog has a `DialogTitle`. `DialogTitle action={null}` hides the X button.
`DialogSurface modalType="alert"` is for confirmations that must be answered.

Incorrect (shadcn structure: `DialogContent` is not the surface here, `DialogHeader` / `DialogFooter` do not exist):

```tsx
<Dialog>
  <DialogContent>
    <DialogHeader><DialogTitle>Delete file?</DialogTitle></DialogHeader>
    <DialogFooter><Button>Cancel</Button></DialogFooter>
  </DialogContent>
</Dialog>
```

Correct:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button icon={<Delete20Regular />}>Delete file</Button>
  </DialogTrigger>
  <DialogSurface modalType="alert">
    <DialogTitle>Delete "Q3 report.docx"?</DialogTitle>
    <DialogDescription>The file moves to the Recycle Bin.</DialogDescription>
    <DialogActions>
      <DialogClose asChild>
        <Button>Cancel</Button>
      </DialogClose>
      <Button appearance="danger" onClick={remove}>Delete</Button>
    </DialogActions>
  </DialogSurface>
</Dialog>
```

`Drawer` (`DrawerHeader`, `DrawerHeaderTitle`, `DrawerBody`, `DrawerClose`) and `Sheet` (`SheetContent`, `SheetHeader`,
`SheetTitle`, `SheetBody`, `SheetFooter`) have their own part names: check their reference files.

## Menu

`Menu` › `MenuTrigger asChild` › `MenuPopover` › `MenuItem`, `MenuDivider`, `MenuGroupHeader`, `MenuItemCheckbox`,
`MenuRadioGroup` + `MenuItemRadio`, `MenuSub`. Handle items with `onSelect`. `MenuItem` wraps its children (icon, label,
`secondaryContent`), so `asChild` with a link does not work: navigate from `onSelect`.

Incorrect:

```tsx
<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem asChild><a href="/settings">Settings</a></DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

Correct:

```tsx
<Menu>
  <MenuTrigger asChild>
    <Button>Open</Button>
  </MenuTrigger>
  <MenuPopover>
    <MenuItem icon={<Settings20Regular />} onSelect={() => navigate("/settings")}>Settings</MenuItem>
    <MenuDivider />
    <MenuItem icon={<SignOut20Regular />} onSelect={signOut}>Sign out</MenuItem>
  </MenuPopover>
</Menu>
```

## Card

`Card` › `CardHeader` (props `image`, `header`, `description`, `action`), `CardContent`, `CardFooter`. There is no
`CardTitle` / `CardDescription`. `appearance`: `filled | filled-alternative | outline | subtle`; `interactive` for a
clickable card.

```tsx
<Card className="w-80">
  <CardHeader
    image={<Avatar name="Priya Patel" color="colorful" />}
    header="Priya Patel shared a file"
    description="5 minutes ago"
    action={<Button appearance="transparent" icon={<MoreHorizontal20Regular />} aria-label="More" />}
  />
  <CardContent>Q4 launch plan. Please review it by Friday.</CardContent>
  <CardFooter>
    <Button appearance="primary">Open</Button>
  </CardFooter>
</Card>
```

## Single components where shadcn/ui has several parts

| shadcn/ui | Yugen UI |
| --- | --- |
| `Avatar` + `AvatarImage` + `AvatarFallback` | `<Avatar name="Ana Ruiz" src={url} />` (initials and color from `name`) |
| `Alert` + `AlertTitle` + `AlertDescription` | `<MessageBar intent="error" title="…">…</MessageBar>` |
| `Badge variant` | `<Badge appearance="tint" color="success">` |
| `Field` + `FieldLabel` + `FieldDescription` + `FieldError` | `<Field label hint validationState validationMessage>` |
| `Pagination` + links | `<Pagination pageCount page onPageChange />` |
| `Progress value={40}` | `<ProgressBar value={0.4} />` (`max` defaults to 1) |
| Popover + Command combobox | `<Combobox options />` |
| `RadioGroupItem` | `<Radio value label />` inside `RadioGroup` |
| `AccordionTrigger` / `AccordionContent` | `AccordionHeader` / `AccordionPanel` |
| Tooltip with trigger and content | `<SimpleTooltip content="…">` (or `Tooltip` › `TooltipTrigger` + `TooltipContent`) |
| sonner `toast.success()` | `toast({ intent: "success", title, body })` |

## Toast

`<Toaster />` once, inside the root provider. Call `toast()` from event handlers.

```tsx
toast({ intent: "success", title: "Saved", body: "Your changes are live." });
toast({ intent: "error", title: "Could not save", action: { label: "Retry", onClick: save } });
```

Use `MessageBar` instead when the message must stay on the page (an error that blocks the form, a warning about the
account).

## Icons

Pass icons through the component's `icon` prop (`Button`, `MenuItem`, `TabsTrigger`, `Badge`, `Input contentBefore`).
Do not size them with classes: the component sets the size. Use the 20 px Fluent icons from `@fluentui/react-icons`
(`Add20Regular`, `Delete20Regular`).

## Lists, empty and loading states

- Nothing to show: `Empty` › `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent` (the action), not a bare
  paragraph.
- Loading: `Skeleton` in the shape of the content; a busy action: `Button loading`.
- Rows to sort, select or scroll through: `DataGrid` (sorting, selection, virtual rows), with `Pagination` below it for
  pages; a simple read-only table: `Table`.
