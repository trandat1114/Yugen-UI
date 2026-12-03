# Nav

Nav is an app's vertical navigation, moving people between its main areas.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/nav

Made of NavItem (icon + label), collapsible NavCategory (NavCategoryItem + NavSubItemGroup + NavSubItem), NavSectionHeader and NavDivider. The selected item has a brand tint background, brand-foreground-2 text and a 4px indicator bar on its leading edge. A closed category that contains the selected item shows the indicator too.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Nav, NavItem, NavCategory, NavCategoryItem, NavSubItemGroup, NavSubItem, NavSectionHeader, NavDivider,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Nav, NavItem, NavCategory, NavCategoryItem, NavSubItemGroup, NavSubItem, NavSectionHeader, NavDivider,
} from "@/components/ui";
```

## Do

- Keep labels short: nouns that name the area (“Reports”, “Settings”).
- Use NavCategory for at most 1 level of children.
- Place Nav on the shell-nav background and use brand only for the selected item.

## Don't

- Don't fill the whole navigation bar with brand color.
- Don't nest categories more than one level deep.
- Don't put actions (Save, Delete) in Nav. It is only for navigation.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedValue / defaultSelectedValue` | `string` | — | Selected item. |
| `onNavItemSelect` | `(value: string, data: { categoryValue? }) => void` | — | Called when a NavItem / NavSubItem is selected. |
| `openCategories / defaultOpenCategories` | `string[]` | `[]` | Open NavCategory values. |
| `onNavCategoryItemToggle` | `(value: string, open: boolean) => void` | — | Called when a category opens or closes. |
| `multiple` | `boolean` | `true` | Allows several categories to be open at once. |
| `density` | `"medium" \| "small"` | `"medium"` | Item height 40 / 32px. |
| `material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a floating glass sidebar (rounded corners, padding, shadow). |
| `NavItem.value / icon / href / asChild / tooltip` | `string / ReactNode / string / boolean / ReactNode` | — | With href it renders an <a>; asChild for router links; tooltip is the label shown when an AppShell sidebar is collapsed to icons (defaults to the item text). |
| `NavCategory.value` | `string` | — | Group key (used in openCategories). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Nav

```tsx
<Nav defaultSelectedValue="home" aria-label="App" className="w-60">
  <NavItem value="home" icon={<Home20Regular />}>Home</NavItem>
  <NavItem value="calendar" icon={<CalendarLtr20Regular />}>Calendar</NavItem>
  <NavItem value="people" icon={<People20Regular />}>People</NavItem>
</Nav>
```

### Category, section header & divider

Controlled with selectedValue / onNavItemSelect; defaultOpenCategories opens groups initially.

```tsx
const [selected, setSelected] = useState("overview");

<Nav
  selectedValue={selected}
  onNavItemSelect={setSelected}
  defaultOpenCategories={["projects"]}
  aria-label="Admin"
  className="w-64"
>
  <NavItem value="overview" icon={<Board20Regular />}>Overview</NavItem>
  <NavItem value="reports" icon={<ChartMultiple20Regular />}>Reports</NavItem>
  <NavSectionHeader>Work</NavSectionHeader>
  <NavCategory value="projects">
    <NavCategoryItem icon={<Folder20Regular />}>Projects</NavCategoryItem>
    <NavSubItemGroup>
      <NavSubItem value="active">Active</NavSubItem>
      <NavSubItem value="archived">Archived</NavSubItem>
    </NavSubItemGroup>
  </NavCategory>
  <NavCategory value="people">
    <NavCategoryItem icon={<People20Regular />}>People</NavCategoryItem>
    <NavSubItemGroup>
      <NavSubItem value="members">Members</NavSubItem>
      <NavSubItem value="roles">Roles</NavSubItem>
    </NavSubItemGroup>
  </NavCategory>
  <NavDivider />
  <NavItem value="settings" icon={<Settings20Regular />}>Settings</NavItem>
</Nav>
```

### Density small

density="small": 32px items for tight spaces.

```tsx
<Nav density="small" defaultSelectedValue="inbox" aria-label="Mail" className="w-56">
  <NavItem value="inbox" icon={<Mail20Regular />}>Inbox</NavItem>
  <NavItem value="sent" icon={<Send20Regular className="rtl:-scale-x-100" />}>Sent</NavItem>
  <NavItem value="drafts" icon={<Document20Regular />}>Drafts</NavItem>
  <NavItem value="deleted" icon={<Delete20Regular />}>Deleted</NavItem>
</Nav>
```
