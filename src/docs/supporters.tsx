import { useEffect, useState } from "react";
import { Heart24Filled, Open16Regular } from "@fluentui/react-icons";
import { Avatar, Badge, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { docsPath } from "./router";
import { GitHubMark } from "./GitHubMark";
import { SakuraBlossom } from "./YugenMark";
import { SUPPORT, type Supporter } from "./support";

const GITHUB_HANDLE = /^[A-Za-z0-9-]{1,39}$/;

function githubProfileOf(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const handle = url.pathname.replace(/^\//, "").replace(/\/$/, "");
    if (url.protocol !== "https:" || url.hostname.toLowerCase() !== "github.com" || !GITHUB_HANDLE.test(handle) || url.search || url.hash) return undefined;
    return `https://github.com/${handle}`;
  } catch {
    return undefined;
  }
}

function githubAvatarOf(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const validPath =
      (url.hostname.toLowerCase() === "github.com" && /^\/[A-Za-z0-9-]{1,39}\.png$/i.test(url.pathname)) ||
      (url.hostname.toLowerCase() === "avatars.githubusercontent.com" && /^\/u\/\d+$/i.test(url.pathname));
    return url.protocol === "https:" && validPath ? value : undefined;
  } catch {
    return undefined;
  }
}

export function githubHandleOf(supporter: Pick<Supporter, "href" | "githubHandle">) {
  const explicit = supporter.githubHandle?.trim().replace(/^@/, "");
  if (explicit && GITHUB_HANDLE.test(explicit)) return explicit;
  return githubProfileOf(supporter.href)?.split("/").pop();
}

export function profileUrlOf(supporter: Supporter, handle: string | undefined) {
  return githubProfileOf(supporter.href) ?? (handle ? "https://github.com/" + handle : undefined);
}

export function avatarUrlOf(supporter: Supporter, handle: string | undefined) {
  const avatar = githubAvatarOf(supporter.avatarUrl);
  if (avatar) return avatar;
  return handle ? "https://github.com/" + handle + ".png?size=80" : undefined;
}

export function parseRemoteSupporter(value: unknown): Supporter | undefined {
  if (!value || typeof value !== "object") return undefined;
  const item = value as Record<string, unknown>;
  if (typeof item.name !== "string" || !item.name.trim()) return undefined;
  const name = item.name.trim();
  const rawHref = typeof item.href === "string" ? item.href.trim() : undefined;
  const rawHandle = typeof item.githubHandle === "string" ? item.githubHandle.trim() : undefined;
  const handle = githubHandleOf({ href: rawHref, githubHandle: rawHandle });
  const href = profileUrlOf({ name, ...(rawHref ? { href: rawHref } : {}), ...(rawHandle ? { githubHandle: rawHandle } : {}) }, handle);
  const avatarUrl = githubAvatarOf(typeof item.avatarUrl === "string" ? item.avatarUrl.trim() : undefined);
  return {
    name,
    ...(href ? { href } : {}),
    ...(handle ? { githubHandle: handle } : {}),
    ...(avatarUrl ? { avatarUrl } : {}),
  };
}

export function useSupporters(support: Pick<typeof SUPPORT, "supporters"> = SUPPORT, supportApiUrl = import.meta.env.VITE_SUPPORT_API_URL as string | undefined) {
  const [remoteSupporters, setRemoteSupporters] = useState<Supporter[]>([]);

  useEffect(() => {
    if (!supportApiUrl) return;
    let cancelled = false;
    void fetch(supportApiUrl, { headers: { Accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: unknown) => {
        const data = (body as { data?: unknown } | null)?.data;
        if (!cancelled && Array.isArray(data)) {
          setRemoteSupporters(data.map(parseRemoteSupporter).filter((item): item is Supporter => Boolean(item)));
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [supportApiUrl]);

  return [...support.supporters, ...remoteSupporters];
}

export function SupporterChip({ supporter }: { supporter: Supporter }) {
  const handle = githubHandleOf(supporter);
  const href = profileUrlOf(supporter, handle);
  const avatarUrl = avatarUrlOf(supporter, handle);
  const content = (
    <>
      <span aria-hidden>
        <Avatar
          name={supporter.name}
          src={avatarUrl}
          size={32}
          color="colorful"
          image={{ loading: "lazy", decoding: "async", referrerPolicy: "no-referrer" }}
        />
      </span>
      <span className="min-w-0 wrap-break-word text-body2 text-foreground-1">{supporter.name}</span>
      {handle && <GitHubMark aria-hidden className="size-4 shrink-0 text-foreground-3 transition-colors group-hover:text-foreground-1" />}
    </>
  );
  const className =
    "group inline-flex max-w-full items-center gap-2 rounded-circular border border-stroke-2 bg-background-1 py-1 ps-1 pe-3 transition-colors duration-faster hover:border-stroke-1-hover hover:bg-background-1-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stroke-focus motion-reduce:transition-none";

  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={supporter.name} className={className}>
          {content}
        </a>
      ) : (
        <span className={className}>{content}</span>
      )}
    </li>
  );
}

function Blossom({ className }: { className: string }) {
  return (
    <svg viewBox="-11 -11 22 22" aria-hidden className={cn("pointer-events-none absolute", className)}>
      <SakuraBlossom />
    </svg>
  );
}

export function SupportersWall({
  supporters,
  title,
  description,
  countLabel,
  action,
  className,
}: {
  supporters: Supporter[];
  title: string;
  description: string;
  countLabel: string;
  action: string;
  className?: string;
}) {
  if (supporters.length === 0) return null;

  return (
    <div className={cn("relative isolate overflow-hidden rounded-2xlarge border border-brand-stroke/40 bg-brand-background-2 p-5 sm:p-6", className)}>
      <Blossom className="-top-5 -inset-e-3 size-24 rotate-12 opacity-50 sm:-top-8 sm:inset-e-4 sm:size-32" />
      <Blossom className="-bottom-5 -inset-s-3 size-16 -rotate-12 opacity-40" />
      <div className="relative grid gap-6 lg:grid-cols-[minmax(13rem,0.75fr)_minmax(0,1.25fr)] lg:items-center">
        <div className="flex min-w-0 flex-col items-start">
          <div className="flex w-full items-start justify-between gap-4">
            <span className="inline-flex size-12 items-center justify-center rounded-circular bg-background-1 text-brand-foreground-1 shadow-4 [&_svg]:size-6">
              <Heart24Filled aria-hidden />
            </span>
            <Badge appearance="tint" color="brand" size="medium">
              Yugen UI
            </Badge>
          </div>
          <h3 className="mt-5 max-w-xs font-display text-title3 font-semibold text-foreground-1">{title}</h3>
          <p className="mt-2 max-w-sm text-body1 text-foreground-2">{description}</p>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="font-display text-title1 font-semibold tracking-[-0.03em] text-foreground-1">{supporters.length}</span>
            <span className="text-body2 text-foreground-2">{countLabel}</span>
          </div>
          <Button asChild size="small" appearance="primary" className="mt-5">
            <a href={docsPath("/support")}>{action}</a>
          </Button>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2" aria-label={title}>
          {supporters.map((supporter, index) => {
            const handle = githubHandleOf(supporter);
            const href = profileUrlOf(supporter, handle);
            const card = (
              <>
                <Avatar
                  name={supporter.name}
                  src={avatarUrlOf(supporter, handle)}
                  size={48}
                  color="colorful"
                  image={{ loading: "lazy", decoding: "async", referrerPolicy: "no-referrer" }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body1-strong text-foreground-1">{supporter.name}</span>
                  {handle ? (
                    <span className="mt-0.5 flex min-w-0 items-center gap-1 truncate text-caption1 text-foreground-3">
                      <GitHubMark className="size-3.5 shrink-0" aria-hidden />@{handle}
                    </span>
                  ) : (
                    <span className="mt-0.5 block truncate text-caption1 text-foreground-3">Yugen supporter</span>
                  )}
                </span>
                {href && <Open16Regular aria-hidden className="size-4 shrink-0 text-foreground-3 transition-colors group-hover:text-foreground-1" />}
              </>
            );
            const cardClassName =
              "group flex min-w-0 items-center gap-3 rounded-xlarge border border-stroke-2 bg-background-1 p-3 transition-colors duration-faster hover:border-stroke-1-hover hover:bg-background-1-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stroke-focus motion-reduce:transition-none";
            return (
              <li key={`${supporter.name}-${supporter.href ?? index}`}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={supporter.name} className={cardClassName}>
                    {card}
                  </a>
                ) : (
                  <div className={cardClassName}>{card}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
