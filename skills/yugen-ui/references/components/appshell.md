# AppShell

AppShell is the frame of an app: a sidebar that collapses to icons or opens as a Drawer, a header and the main content.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/appshell

AppShell places its parts on a grid: Sidebar on the start side, AppShellHeader on top, AppShellMain in the middle and AppShellAside on the end side; a part you leave out takes no space. From `breakpoint` up (a container query, so it follows the frame, not the screen) the sidebar sits in the layout and SidebarTrigger collapses it to an icon rail, with item names in Tooltips. Below it, the same content opens in a Drawer: following a link or choosing a Nav item closes it and focus returns to the button that opened it. Ctrl+B (⌘B) works like SidebarTrigger, except while typing in a field or composing with an IME; on a page with several AppShells (like this one) only the frame that has focus or was clicked last responds. `persistKey` saves the collapsed state (and width) in a cookie; the Drawer is never saved. With server rendering, read the cookie with `readAppShellCookie(cookieHeader, key)` and pass `defaultCollapsed` so nothing flashes. AppShell is a container named `app-shell`: parts that follow the frame width use `@3xl/app-shell:…`. The top bar height is the `--app-shell-header` variable (3.5rem by default); SidebarHeader and the sticky parts follow it. A SidebarTrigger at the bottom of the sidebar (in SidebarFooter) is the wide-screen collapse button: it sits in the rail's icon column, so it stays in the same place expanded and collapsed and a second click needs no aiming; with `collapsible="offcanvas"` it floats at that corner while the sidebar is hidden. When a frame has one, the SidebarTrigger in the top bar only opens the Drawer on narrow frames. A button you build yourself should also stay put when pressed. SidebarTrigger has a Tooltip with its label and shortcut. The demos below sit inside the docs page, so AppShellMain uses `asChild` with a `div` (a page has one `<main>`).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  AppShell, AppShellHeader, AppShellMain, AppShellAside, AppShellFooter,
  Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarTrigger, SidebarRail,
  useAppShell, readAppShellCookie,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  AppShell, AppShellHeader, AppShellMain, AppShellAside, AppShellFooter,
  Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarTrigger, SidebarRail,
  useAppShell, readAppShellCookie,
} from "@/components/ui";
```

## Do

- Put AppShell at the root of the app, as tall as the screen; content scrolls inside AppShellMain.
- Give every NavItem in the sidebar an icon when using collapsible="icon", so the rail stays usable.
- Use persistKey so people find the sidebar as they left it when they come back.

## Don't

- Don't put anything other than AppShell parts directly inside AppShell: the grid will place it in an empty cell.
- Don't nest AppShellMain (a <main>) in a page that already has one; use asChild with a div.
- Don't change Ctrl+B to a key the browser or an editor already uses.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `breakpoint` | `"lg" \| "xl" \| "2xl" \| "3xl" \| "4xl" \| "5xl"` | `"4xl"` | AppShell width (not the screen width) from which the sidebar sits in the layout and AppShellAside shows: 32 / 36 / 42 / 48 / 56 / 64rem, the same sizes as the `@lg` … `@5xl` container queries. Below it, a Drawer. |
| `layout` | `"sidebar" \| "header"` | `"sidebar"` | sidebar: the sidebar runs the full height with the top bar beside it. header: the top bar spans the full width with the sidebar below it. |
| `scroll` | `"main" \| "page"` | `"main"` | main: the frame is as tall as the screen and AppShellMain scrolls (apps). page: the whole page scrolls, the top bar and sidebar stick (content sites). |
| `collapsed / defaultCollapsed` | `boolean` | `false` | Sidebar collapsed on wide frames. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — | Called when the sidebar collapses or expands. |
| `persistKey` | `string` | — | Cookie name for the collapsed state and width; a saved value wins over defaultCollapsed, and a missing or malformed cookie falls back to it. Letters, digits, _ and - only: with any other name nothing is saved (a warning in development). The cookie holds only collapsed or expanded, plus the width in px once a resizable Sidebar has been dragged. It is set on path=/ with samesite=lax, and secure on https, so each app on the same domain needs its own name. |
| `shortcut` | `string \| false` | `"b"` | Key used with Ctrl / ⌘; false turns it off. With several AppShells on a page, only the one that has focus or was clicked last responds. |
| `skipLink` | `boolean` | `true` | A “Skip to content” link shown on focus. |
| `Sidebar.collapsible` | `"icon" \| "offcanvas" \| "none"` | `"icon"` | Collapse to an icon rail, hide completely, or always stay open. |
| `Sidebar.resizable` | `boolean` | `false` | SidebarRail becomes a splitter that resizes the sidebar (arrow keys, Home / End, Enter collapses). |
| `Sidebar.defaultWidth / minWidth / maxWidth` | `number` | `256 / 200 / 400` | Open width in px. |
| `Sidebar.label` | `string` | — | Name of the Drawer on narrow frames. |
| `SidebarGroup.label` | `ReactNode` | — | Group name; in the rail it is kept for screen readers only. |
| `AppShellHeader / AppShellMain / AppShellAside / AppShellFooter.asChild` | `boolean` | — | Render the header / main / aside / footer as the child element. |
| `useAppShell()` | `AppShellState` | — | narrow, collapsed, setCollapsed, drawerOpen, setDrawerOpen, toggleSidebar, rail. |
| `readAppShellCookie(cookie, persistKey)` | `{ collapsed, width? } \| undefined` | — | Reads the saved state from document.cookie, or from the Cookie header when rendering on the server. Callable in a Server Component when imported from yugen-ui (the package root). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### AppShell

Shared setup used by the example:

```tsx
function Logo() {
  return (
    <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-medium bg-brand-background font-semibold text-foreground-on-brand">
      桜
    </span>
  );
}

function Placeholder() {
  return <div className="m-4 h-40 rounded-large border border-stroke-2 bg-background-1" />;
}
```

```tsx
<div className="h-104 w-full overflow-hidden rounded-large border border-stroke-2">
  <AppShell breakpoint="lg" className="h-full" skipLink={false}>
    <Sidebar resizable>
      <SidebarHeader>
        <Logo />
        <span className="truncate font-semibold in-data-rail:hidden">Sakura</span>
      </SidebarHeader>
      <SidebarContent>
        <Nav defaultSelectedValue="home" aria-label="App">
          <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
          <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
          <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
          <NavSectionHeader>Manage</NavSectionHeader>
          <NavItem value="people" icon={<People20Regular />}>Members</NavItem>
          <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
        </Nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarTrigger />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
    <AppShellHeader>
      <SidebarTrigger />
      <span className="font-semibold">Home</span>
    </AppShellHeader>
    <AppShellMain asChild>
      <div>
        <Placeholder />
      </div>
    </AppShellMain>
  </AppShell>
</div>
```

### Narrow frame

Below the breakpoint, SidebarTrigger opens the sidebar in a Drawer. Choosing an item closes it.

```tsx
<div className="h-72 w-full overflow-hidden rounded-large border border-stroke-2">
  <AppShell className="h-full" skipLink={false}>
    <Sidebar>
      <SidebarContent>
        <Nav defaultSelectedValue="home" aria-label="App">
          <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
          <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
          <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
          <NavSectionHeader>Manage</NavSectionHeader>
          <NavItem value="people" icon={<People20Regular />}>Members</NavItem>
          <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
        </Nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarTrigger />
      </SidebarFooter>
    </Sidebar>
    <AppShellHeader>
      <SidebarTrigger />
      <span className="font-semibold">Home</span>
    </AppShellHeader>
    <AppShellMain asChild>
      <div className="p-4">Page content</div>
    </AppShellMain>
  </AppShell>
</div>
```

### Changing the breakpoint

breakpoint="2xl" (42rem). The breakpoint is measured against the AppShell's own width, not the screen: drag the frame's bottom corner to try it. Crossing it while the Drawer is open closes the Drawer and moves focus to SidebarTrigger, or to the content when the trigger is hidden; the collapsed state is kept. For your own parts that should switch at the same point, use `@2xl/app-shell:…`, or `useAppShell().narrow` for behavior (always false during server rendering). `md:` and useMediaQuery follow the screen, so they won't line up.

```tsx
function BreakpointStatus() {
  const { narrow } = useAppShell();
  return <p>{narrow ? "Narrower than 42rem: the sidebar opens in a Drawer." : "42rem or wider: the sidebar is part of the layout."}</p>;
}

function ResizableShell() {
  return (
    <div className="h-72 w-full min-w-64 max-w-full resize-x overflow-hidden rounded-large border border-stroke-2">
      <AppShell breakpoint="2xl" className="h-full" skipLink={false}>
        <Sidebar>
          <SidebarContent>
            <Nav defaultSelectedValue="home" aria-label="App">
              <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
              <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
              <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
              <NavSectionHeader>Manage</NavSectionHeader>
              <NavItem value="people" icon={<People20Regular />}>Members</NavItem>
              <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
            </Nav>
          </SidebarContent>
          <SidebarFooter>
            <SidebarTrigger />
          </SidebarFooter>
        </Sidebar>
        <AppShellHeader>
          <SidebarTrigger />
          <span className="font-semibold">Home</span>
        </AppShellHeader>
        <AppShellMain asChild>
          <div className="space-y-3 p-4">
            <BreakpointStatus />
            <div className="grid gap-3 @2xl/app-shell:grid-cols-2">
              <div className="h-20 rounded-large border border-stroke-2 bg-background-1" />
              <div className="h-20 rounded-large border border-stroke-2 bg-background-1" />
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  );
}
```

### Sidebar + aside

AppShellAside sits after the content and shows from the breakpoint up. On narrow frames, move its content to a Sheet or its own page.

```tsx
<div className="h-104 w-full overflow-hidden rounded-large border border-stroke-2">
  <AppShell breakpoint="lg" defaultCollapsed className="h-full" skipLink={false}>
    <Sidebar>
      <SidebarContent>
        <Nav defaultSelectedValue="home" aria-label="App">
          <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
          <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
          <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
          <NavSectionHeader>Manage</NavSectionHeader>
          <NavItem value="people" icon={<People20Regular />}>Members</NavItem>
          <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
        </Nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarTrigger />
      </SidebarFooter>
    </Sidebar>
    <AppShellHeader>
      <SidebarTrigger />
      <span className="font-semibold">Inbox</span>
    </AppShellHeader>
    <AppShellMain asChild>
      <div className="p-4">Message list</div>
    </AppShellMain>
    <AppShellAside className="w-56 p-4" aria-label="Details">
      <p className="font-semibold">Details</p>
      <p className="text-caption1 text-foreground-3">Sender, attachments, labels.</p>
    </AppShellAside>
  </AppShell>
</div>
```

### Content page: the whole page scrolls

No Sidebar, so its column is 0 wide. scroll="page" suits content sites (blog, store, landing): the whole page scrolls, the top bar sticks and AppShellFooter sits at the end of the page. Inside an area that scrolls itself, like this frame, that area takes the place of the window.

```tsx
<div className="h-72 w-full overflow-hidden rounded-large border border-stroke-2">
  <AppShell scroll="page" className="h-full min-h-0 overflow-y-auto" skipLink={false}>
    <AppShellHeader>
      <span className="me-auto font-semibold">Sakura</span>
      <Button appearance="subtle">Products</Button>
      <Button appearance="primary">Sign in</Button>
    </AppShellHeader>
    <AppShellMain asChild>
      <div className="flex flex-col gap-3 p-4">
        <div className="h-40 rounded-large border border-stroke-2 bg-background-1" />
        <div className="h-40 rounded-large border border-stroke-2 bg-background-1" />
      </div>
    </AppShellMain>
    <AppShellFooter asChild>
      <div className="p-4 text-caption1 text-foreground-3">© Sakura</div>
    </AppShellFooter>
  </AppShell>
</div>
```

### Top bar across

layout="header": the top bar (logo, search, account) spans the full width and the sidebar sits below it. Suits admin pages.

Shared setup used by the example:

```tsx
function Logo() {
  return (
    <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-medium bg-brand-background font-semibold text-foreground-on-brand">
      桜
    </span>
  );
}
```

```tsx
<div className="h-104 w-full overflow-hidden rounded-large border border-stroke-2">
  <AppShell layout="header" breakpoint="lg" className="h-full" skipLink={false}>
    <AppShellHeader>
      <SidebarTrigger />
      <Logo />
      <span className="font-semibold">Sakura Admin</span>
    </AppShellHeader>
    <Sidebar defaultWidth={224}>
      <SidebarContent>
        <Nav defaultSelectedValue="home" aria-label="App">
          <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
          <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
          <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
          <NavSectionHeader>Manage</NavSectionHeader>
          <NavItem value="people" icon={<People20Regular />}>Members</NavItem>
          <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
        </Nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarTrigger />
      </SidebarFooter>
    </Sidebar>
    <AppShellMain asChild>
      <div className="p-4">Customer list</div>
    </AppShellMain>
  </AppShell>
</div>
```

### Hidden sidebar & useAppShell

collapsible="offcanvas" suits lists without icons (conversations, files): collapsing hides it completely. A button in the sidebar that is not a link closes the Drawer itself with useAppShell().

```tsx
function NewChatButton() {
  const { setDrawerOpen } = useAppShell();
  return (
    <Button icon={<Compose20Regular />} className="justify-start" onClick={() => setDrawerOpen(false)}>
      New chat
    </Button>
  );
}

function ChatShell() {
  return (
    <div className="h-104 w-full overflow-hidden rounded-large border border-stroke-2">
      <AppShell breakpoint="lg" className="h-full" skipLink={false}>
        <Sidebar collapsible="offcanvas" defaultWidth={240}>
          <SidebarHeader>
            <Chat20Regular />
            <span className="font-semibold">Assistant</span>
          </SidebarHeader>
          <SidebarContent>
            <Nav defaultSelectedValue="a" aria-label="Conversations">
              <NavItem value="a">Weekly plan</NavItem>
              <NavItem value="b">Report summary</NavItem>
              <NavItem value="c">Translate email</NavItem>
            </Nav>
          </SidebarContent>
          <SidebarFooter>
            <NewChatButton />
            <SidebarTrigger />
          </SidebarFooter>
        </Sidebar>
        <AppShellHeader>
          <SidebarTrigger />
          <span className="font-semibold">Weekly plan</span>
        </AppShellHeader>
        <AppShellMain asChild>
          <div className="p-4">Messages</div>
        </AppShellMain>
      </AppShell>
    </div>
  );
}
```
