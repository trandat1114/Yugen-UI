# Blog

BlogCard, BlogList and BlogTagFilter build a blog index: link cards with cover, author and date, a grid with a featured post, tag filters and search.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/blog

Not tied to a router or a Markdown engine: each post is an object (id, title, href, excerpt, cover, author, published, readingTime, tags), from a Markdown file's front matter or from a CMS. BlogCard is an <article>; the title is the link and its click area covers the card, and the excerpt is the link's description, so a screen reader reads the post's name instead of the whole card. The cover sits in a 16:9 frame that holds its space and loads lazily; dates use <time>. BlogList lays posts out in a grid (or a list of horizontal cards), puts the featured post first and two columns wide, shows placeholder cards while loading, an empty state when a filter finds nothing, and a Load more button. BlogTagFilter is a group of toggle buttons (aria-pressed) with an All button; filterPosts() searches titles, excerpts and tags, ignoring accents. The filter state and the URL belong to your app. For each post's page, combine Article with Markdown (see Article).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { BlogCard, BlogList, BlogTagFilter, filterPosts, type BlogPost } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { BlogCard, BlogList, BlogTagFilter, filterPosts, type BlogPost } from "@/components/ui";
```

## Do

- Set headingLevel from the page structure (h2 when the page title is the h1).
- Keep the tags and the search in the URL so people can share a filtered list.
- Write alt text for covers, or an empty alt when the image is decorative.

## Don't

- Don't put other buttons or links inside a card: the card is already a link.
- Don't cut titles with an ellipsis; only the excerpt is clamped (3 lines).
- Don't use color as the only sign of an active tag: the buttons have aria-pressed and change their fill.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `BlogCard.post` | `BlogPost` | — | id, title, href, excerpt, cover, author, published, readingTime, tags. |
| `BlogCard.headingLevel / layout / featured` | `"h2" \| "h3" \| "h4" / "vertical" \| "horizontal" / boolean` | `"h3" / "vertical" / false` | Heading level, layout, featured post. |
| `BlogCard.renderLink` | `({ href, children, className }) => ReactNode` | — | Your router's link; keep className so the click area covers the card. |
| `BlogList.posts / layout` | `BlogPost[] / "grid" \| "list"` | `— / "grid"` | The posts and how they are arranged. |
| `BlogList.loading / loadingCount / empty` | `boolean / number / ReactNode` | `false / 3 / —` | Loading (placeholder cards) and the empty state. |
| `BlogList.hasMore / onLoadMore / loadingMore` | `boolean / () => void / boolean` | — | The Load more button. |
| `BlogList.featuredId / renderCard` | `string / (post) => ReactNode` | — | Featured post moved first, replacement card. |
| `BlogTagFilter.tags / selected / onSelectedChange / single` | `(string \| { tag, count })[] / string[] / (tags) => void / boolean` | — | Tags, selected tags (controlled), single choice. |
| `filterPosts(posts, { query, tags, match })` | `BlogPost[]` | — | Accent-insensitive filter on title, excerpt and tags; match any / all. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Blog

```tsx
// mountain, sunset, landscape: any image URL (generated SVGs here).
const POSTS: BlogPost[] = [
  {
    id: "release-2-4",
    title: "Release 2.4: faster search and exports",
    href: "/blog/release-2-4",
    excerpt: "Search answers in under 50 ms, and every table can be exported to CSV.",
    cover: { src: sunset, alt: "Sunset over hills" },
    author: { name: "Linh Tran" },
    published: "2026-11-18",
    readingTime: 3,
    tags: ["release"],
  },
  {
    id: "spacing",
    title: "Calm interfaces with spacing, not borders",
    href: "/blog/spacing",
    excerpt: "How a spacing scale and clear headings replace most dividers.",
    cover: { src: mountain, alt: "Mountains under a pale sky" },
    author: { name: "Linh Tran" },
    published: "2026-11-02",
    readingTime: 6,
    tags: ["design"],
  },
  {
    id: "focus",
    title: "A focus ring that never disappears",
    href: "/blog/focus",
    excerpt: "Outline-only focus, forced colors and why border-radius stays put.",
    cover: { src: landscape, alt: "A lake below mountains" },
    author: { name: "Minh Pham" },
    published: "2026-10-21",
    readingTime: 4,
    tags: ["accessibility", "design"],
  },
  {
    id: "tokens",
    title: "Design tokens in a cascade layer",
    href: "/blog/tokens",
    excerpt: "Your own token values now win whatever the file order.",
    author: { name: "Minh Pham" },
    published: "2026-10-09",
    readingTime: 5,
    tags: ["engineering"],
  },
];

const TAGS = ["release", "design", "accessibility", "engineering"].map((tag) => ({
  tag,
  count: POSTS.filter((p) => p.tags?.includes(tag)).length,
}));

function BlogDemo() {
  const [query, setQuery] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const filtering = query.trim() !== "" || tags.length > 0;
  const posts = filterPosts(POSTS, { query, tags });
  return (
    <div className="flex w-full flex-col gap-4">
      <SearchBox value={query} onValueChange={setQuery} placeholder="Search posts" aria-label="Search posts" className="max-w-sm" />
      <BlogTagFilter tags={TAGS} selected={tags} onSelectedChange={setTags} />
      <BlogList posts={posts} featuredId={filtering ? undefined : "release-2-4"} headingLevel="h2" locale="en-US" />
    </div>
  );
}
```

### Loading

Placeholder cards match the real cards' size, so nothing shifts when the posts arrive.

```tsx
<BlogList posts={[]} loading loadingCount={3} />
```

### No matching posts

empty replaces the default text when a filter finds nothing.

```tsx
<BlogList posts={[]} empty="No posts with this tag yet." />
```
