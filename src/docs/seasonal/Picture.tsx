import { seasonalAssetSources } from "./packs";

/** A seasonal picture from public/seasonal/: decorative (empty alt), lazy, with its intrinsic size to avoid layout shift. */
export function SeasonalPicture({ assetKey, className, sizes }: { assetKey: string | null; className: string; sizes: string }) {
  const source = assetKey ? seasonalAssetSources(assetKey) : null;
  if (!source) return null;
  const width = 640;
  return (
    <img
      className={className}
      src={source.src}
      srcSet={source.srcSet}
      sizes={source.srcSet ? sizes : undefined}
      width={width}
      height={Math.round(width / source.ratio)}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
