import { Switch } from "@/components/ui";
import { useLocale } from "../i18n";
import { useSeasonal } from "./store";

/**
 * Appearance menu (#533): readers turn the seasonal theme off, or back on. Shown while a theme is on, or after they
 * turned it off; never in the dashboard preview. The runtime loads only when the switch is used.
 */
export function SeasonalSwitch() {
  const { entry, source, off } = useSeasonal();
  const { t } = useLocale();
  if (!import.meta.env.VITE_SEASONAL_THEME_URL || source === "preview" || (!entry && !off)) return null;
  return (
    <div className="mt-4 border-t border-stroke-2 pt-3">
      <Switch
        label={t("appearance.seasonal")}
        checked={!off}
        onCheckedChange={(on) => void import("./runtime").then((module) => module.setSeasonalDecorations(on))}
      />
    </div>
  );
}
