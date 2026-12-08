# Carousel

Carousel presents content one slide at a time, navigated with previous / next buttons, dots, thumbnails or the arrow keys.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/carousel

The track uses CSS scroll-snap, so swiping and scrolling work natively on every device. loop wraps around at both ends; slidesPerView (e.g. 1.15) and gap reveal part of the next slide. Autoplay shows its progress inside the active dot and pauses on hover, when a slide has focus or when the tab is hidden. It doesn't start on its own if the user prefers reduced motion. Each slide is labeled “Slide x / n”; the dots and thumbnails are a tablist controlled with the arrow keys (swapped in RTL) and Home / End.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Carousel, CarouselViewport, CarouselCard, CarouselNavContainer, CarouselThumbnails, CarouselThumbnail,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Carousel, CarouselViewport, CarouselCard, CarouselNavContainer, CarouselThumbnails, CarouselThumbnail,
} from "@/components/ui";
```

## Do

- Give the Carousel an aria-label. Each slide is labeled “Slide x / n” automatically; thumbnails should have their own aria-label.
- Keep 3–6 slides of the same kind; use a fractional slidesPerView (1.15, 2.5) to hint that more content follows.
- When autoplay is on, always show the pause button (CarouselNavContainer showAutoplayToggle).

## Don't

- Don't put important information only in a hidden slide.
- Don't turn autoplay on by default for content people need to read carefully.
- Don't use both dots and thumbnails in the same Carousel.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loop` | `boolean` | `false` | Wraps around at both ends. The old name circular is deprecated (removed in 1.0). |
| `slidesPerView` | `number` | — | Number of slides visible at once; a fraction reveals the next slide (1.15, 2.5). Leave it empty for 100%. |
| `gap` | `"none" \| "extra-small" \| "small" \| "medium" \| "large" \| "extra-large"` | `"small"` | Spacing between slides (spacing token). The short names "XS" … "XL" are deprecated (removed in 1.0). |
| `autoplay / defaultAutoplay / onAutoplayChange` | `boolean / boolean / (value) => void` | `— / false` | Autoplay (controlled / uncontrolled). defaultAutoplay is ignored under prefers-reduced-motion. |
| `autoplayInterval` | `number` | `4000` | Time per slide (ms); progress shows in the active dot / thumbnail. |
| `activeIndex / defaultActiveIndex / onActiveIndexChange` | `number / number / (index: number) => void` | `— / 0` | Current slide, counted from 0 (controlled / uncontrolled); called when the current slide changes. |
| `CarouselCard.className` | `string` | — | basis-full by default; basis-4/5 or basis-1/2 when slidesPerView isn't used. |
| `CarouselNavContainer.showAutoplayToggle` | `boolean` | `false` | Shows the button that turns autoplay on / off. The old name autoplay is deprecated (removed in 1.0). |
| `CarouselNavContainer.previousLabel / nextLabel` | `string` | `"Previous slide" / "Next slide"` | aria-label of the navigation buttons. The old name prevLabel is deprecated (removed in 1.0). |
| `CarouselThumbnails / CarouselThumbnail` | `HTMLAttributes / ButtonHTMLAttributes` | — | Thumbnail tablist; each CarouselThumbnail matches the slide at the same position. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Carousel

```tsx
<Carousel loop aria-label="Highlights" className="w-full max-w-2xl">
  <CarouselViewport>
    <CarouselCard>
      <div className="relative h-64 overflow-hidden rounded-xlarge bg-gradient-aurora">
        <div className="absolute inset-s-4 bottom-4 max-w-xs rounded-medium bg-background-1 p-3 shadow-4">
          <p className="text-subtitle2 font-semibold">Fluent 2 for the web</p>
          <p className="text-caption1 text-foreground-3">Tokens, components and docs stay in sync.</p>
        </div>
      </div>
    </CarouselCard>
    <CarouselCard>
      <div className="relative h-64 overflow-hidden rounded-xlarge">
        <BloomArt />
        <div className="absolute inset-s-4 bottom-4 max-w-xs rounded-medium bg-background-1 p-3 shadow-4">
          <p className="text-subtitle2 font-semibold">Bloom follows your brand</p>
          <p className="text-caption1 text-foreground-3">Change data-brand and the illustration follows.</p>
        </div>
      </div>
    </CarouselCard>
    <CarouselCard>
      <div className="relative h-64 overflow-hidden rounded-xlarge bg-gradient-sunset">
        <div className="absolute inset-s-4 bottom-4 max-w-xs rounded-medium bg-background-1 p-3 shadow-4">
          <p className="text-subtitle2 font-semibold">Expressive style</p>
          <p className="text-caption1 text-foreground-3">Gradients are for illustrations and heroes only.</p>
        </div>
      </div>
    </CarouselCard>
    <CarouselCard>
      <div className="relative h-64 overflow-hidden rounded-xlarge bg-gradient-brand">
        <div className="absolute inset-s-4 bottom-4 max-w-xs rounded-medium bg-background-1 p-3 shadow-4">
          <p className="text-subtitle2 font-semibold">Light & dark</p>
          <p className="text-caption1 text-foreground-3">Switch themes right in the example frame.</p>
        </div>
      </div>
    </CarouselCard>
  </CarouselViewport>
  <CarouselNavContainer showAutoplayToggle />
</Carousel>
```

### Peek & loop

slidesPerView={1.15} reveals 15% of the next slide, gap="medium" widens the spacing; loop wraps around at both ends.

```tsx
// scenery: { title, src }[] with any image URL (generated SVGs here).
<Carousel loop slidesPerView={1.15} gap="medium" aria-label="Scenery" className="w-full">
  <CarouselViewport>
    {scenery.map((item) => (
      <CarouselCard key={item.title}>
        <Image src={item.src} alt={item.title} fit="cover" shape="rounded" className="h-40" />
        <p className="pt-1 text-caption1 text-foreground-3">{item.title}</p>
      </CarouselCard>
    ))}
  </CarouselViewport>
  <CarouselNavContainer />
</Carousel>
```

### Autoplay with progress

The active dot grows longer and fills up over autoplayInterval; hovering or focusing a slide, or hiding the tab, pauses it.

```tsx
const tips = [
  { title: "Shortcuts", text: "Press Ctrl + K to open the command palette from anywhere.", icon: <Keyboard20Regular /> },
  { title: "Dark theme", text: "Switch between Web Light and Web Dark right in the example frame.", icon: <WeatherMoon20Regular /> },
  { title: "Local brand", text: "Set data-brand on an element to recolor just that area.", icon: <Color20Regular /> },
];

<Carousel loop defaultAutoplay autoplayInterval={5000} aria-label="Tips" className="w-full">
  <CarouselViewport>
    {tips.map((tip) => (
      <CarouselCard key={tip.title}>
        <div className="flex h-36 flex-col justify-center gap-1 rounded-xlarge border border-stroke-2 bg-background-1 p-4">
          <span className="flex text-brand-foreground-1 [&>svg]:size-6">{tip.icon}</span>
          <p className="text-subtitle2 font-semibold">{tip.title}</p>
          <p className="text-body1 text-foreground-2">{tip.text}</p>
        </div>
      </CarouselCard>
    ))}
  </CarouselViewport>
  <CarouselNavContainer showAutoplayToggle />
</Carousel>
```

### Thumbnails

CarouselThumbnails replaces the dots: a tablist of small images that scrolls to the active one. Give each image an aria-label.

```tsx
<Carousel aria-label="Photo gallery" className="w-full">
  <CarouselViewport>
    {scenery.map((item) => (
      <CarouselCard key={item.title}>
        <Image src={item.src} alt={item.title} fit="cover" shape="rounded" className="h-40" />
      </CarouselCard>
    ))}
  </CarouselViewport>
  <CarouselThumbnails aria-label="Choose a photo" className="mx-auto w-fit max-w-full">
    {scenery.map((item) => (
      <CarouselThumbnail key={item.title} aria-label={item.title}>
        <Image src={item.src} alt="" fit="cover" />
      </CarouselThumbnail>
    ))}
  </CarouselThumbnails>
</Carousel>
```
