import { useState } from "react";
import {
  BookOpen20Regular,
  ChartMultiple20Regular,
  Navigation20Regular,
  News20Regular,
  PeopleTeam20Regular,
  Sparkle20Regular,
} from "@fluentui/react-icons";
import {
  Button,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Nav,
  NavCategory,
  NavCategoryItem,
  NavItem,
  NavSubItem,
  NavSubItemGroup,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  OverlayDrawer,
} from "@/components/ui";

export const meta = {
  title: "Site header",
  description: "NavigationMenu with a product menu; a Drawer when the header is narrower than 42rem",
  order: 18,
  category: "marketing",
  wide: true,
  minHeight: "22rem",
};

const ICONS = {
  analytics: <ChartMultiple20Regular />,
  assistant: <Sparkle20Regular />,
  teams: <PeopleTeam20Regular />,
  docs: <BookOpen20Regular />,
  blog: <News20Regular />,
};

const CONTENT = {
  brand: "Sakura Studio",
  label: "Main",
  openMenu: "Open menu",
  close: "Close",
  menus: [
    {
      label: "Product",
      items: [
        { title: "Analytics", description: "Dashboards your whole team can read", href: "#analytics", icon: "analytics" },
        { title: "Assistant", description: "Answers from your own documents", href: "#assistant", icon: "assistant" },
        { title: "Teams", description: "Spaces, roles and shared views", href: "#teams", icon: "teams" },
      ],
    },
    {
      label: "Resources",
      items: [
        { title: "Documentation", description: "Guides and API reference", href: "#docs", icon: "docs" },
        { title: "Blog", description: "Product news and stories", href: "#blog", icon: "blog" },
      ],
    },
  ],
  links: [{ label: "Pricing", href: "#pricing" }],
  signIn: "Sign in",
  cta: "Get started",
};

export type SiteHeaderContent = typeof CONTENT;

export default function SiteHeader({ content = CONTENT }: { content?: SiteHeaderContent }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="@container w-full">
      <header className="flex items-center gap-2 rounded-xlarge border border-stroke-2 bg-background-1 px-4 py-2">
        <a href="#top" className="me-4 rounded-medium font-display text-subtitle2 font-semibold text-foreground-1">
          {content.brand}
        </a>
        <NavigationMenu aria-label={content.label} className="hidden @2xl:flex">
          <NavigationMenuList>
            {content.menus.map((menu) => (
              <NavigationMenuItem key={menu.label}>
                <NavigationMenuTrigger>{menu.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[min(30rem,calc(100vw-4rem))] gap-1 sm:grid-cols-2">
                    {menu.items.map((item) => (
                      <li key={item.href}>
                        <NavigationMenuLink href={item.href} icon={ICONS[item.icon as keyof typeof ICONS]} description={item.description}>
                          {item.title}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
            {content.links.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink href={link.href}>{link.label}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="ms-auto flex items-center gap-2">
          <Button appearance="subtle" className="hidden @md:inline-flex">
            {content.signIn}
          </Button>
          <Button appearance="primary">{content.cta}</Button>
          <Button appearance="subtle" icon={<Navigation20Regular />} aria-label={content.openMenu} className="@2xl:hidden" onClick={() => setOpen(true)} />
        </div>
      </header>
      <OverlayDrawer open={open} onOpenChange={setOpen} position="start">
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button appearance="subtle" onClick={close}>
                {content.close}
              </Button>
            }
          >
            {content.brand}
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <Nav aria-label={content.label}>
            {content.menus.map((menu) => (
              <NavCategory key={menu.label} value={menu.label}>
                <NavCategoryItem>{menu.label}</NavCategoryItem>
                <NavSubItemGroup>
                  {menu.items.map((item) => (
                    <NavSubItem key={item.href} value={item.href} href={item.href} onClick={close}>
                      {item.title}
                    </NavSubItem>
                  ))}
                </NavSubItemGroup>
              </NavCategory>
            ))}
            {content.links.map((link) => (
              <NavItem key={link.href} value={link.href} href={link.href} onClick={close}>
                {link.label}
              </NavItem>
            ))}
            <NavItem value="sign-in" href="#sign-in" onClick={close}>
              {content.signIn}
            </NavItem>
          </Nav>
        </DrawerBody>
      </OverlayDrawer>
    </div>
  );
}
