import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import {
  BASE16_KEYS,
  BUILTIN_THEMES,
  brandColors,
  contrast,
  fontFamilies,
  radii,
  type Base16Theme,
} from "@toasty/tokens";
import { Example, type Page, type PageProps } from "./section";

export const foundationPages: Page[] = [
  { id: "brand", title: "Brand", Content: BrandPage },
  { id: "typography", title: "Typography", Content: TypographyPage },
  { id: "color-roles", title: "Color roles", Content: ColorRolesPage },
  { id: "radii", title: "Radii", Content: RadiiPage },
  { id: "elevation", title: "Elevation", Content: ElevationPage },
  { id: "themes", title: "Themes", Content: ThemesPage },
];

const brandSwatches = [
  { name: "Toast", value: brandColors.toast },
  { name: "Crust", value: brandColors.crust },
  { name: "Crumb", value: brandColors.crumb },
];

const semanticRoles = [
  ["--bg", "Background"],
  ["--panel", "Panel"],
  ["--hover", "Hover"],
  ["--field-surface", "Field"],
  ["--text", "Text"],
  ["--text-dim", "Secondary text"],
  ["--accent", "Accent"],
  ["--theme-primary", "Primary"],
  ["--selected-fill", "Selected"],
  ["--theme-destructive", "Destructive"],
  ["--theme-info", "Info"],
  ["--theme-success", "Success"],
  ["--theme-warning", "Warning"],
  ["--agent-contribution", "Agent"],
] as const;

const elevations = [
  { name: "Fields and panes", token: "none" },
  { name: "Cards", token: "--shadow-card" },
  { name: "Overlays", token: "--shadow-overlay" },
] as const;

function BrandPage() {
  return (
    <>
      <Example label="Wordmark and icon">
        <div className="flex flex-wrap items-center gap-8">
          <span className="brand-lockup" role="img" aria-label="toasty">
            <span className="brand-icon" />
            <span className="brand-wordmark" />
          </span>
          <span
            className="brand-icon"
            role="img"
            aria-label="toasty icon"
            style={{ inlineSize: "4rem" }}
          />
        </div>
      </Example>
      <Example label="Identity colors">
        <div className="grid gap-4 sm:grid-cols-3">
          {brandSwatches.map((swatch) => (
            <Swatch key={swatch.name} color={swatch.value} name={swatch.name} className="h-20">
              {swatch.value}
            </Swatch>
          ))}
        </div>
      </Example>
    </>
  );
}

function TypographyPage() {
  return (
    <>
      <Example label="Display, Manrope Bold">
        <p className="display-heading text-[3.5rem]">Ship together</p>
      </Example>
      <Example label="Interface, Figtree">
        <div className="space-y-3">
          <p className="text-3xl font-semibold">Page heading, SemiBold</p>
          <p className="text-lg font-semibold">Subheading, SemiBold</p>
          <p className="max-w-prose text-sm">
            Body text uses Figtree Medium. Humans and coding agents collaborate on the same
            repositories, reviews and workflows.
          </p>
          <p className="text-[0.8125rem] text-[var(--text-dim)]">Caption, secondary text</p>
          <code className="font-mono text-sm">git push co main</code>
        </div>
      </Example>
      <Example label="Font stacks">
        <dl className="grid gap-2 text-sm">
          {Object.entries(fontFamilies).map(([role, stack]) => (
            <div key={role} className="grid gap-1 sm:grid-cols-[6rem_1fr]">
              <dt className="font-semibold">{role}</dt>
              <dd className="font-mono text-xs text-[var(--text-dim)]">{stack}</dd>
            </div>
          ))}
        </dl>
      </Example>
    </>
  );
}

function ColorRolesPage({ theme }: PageProps) {
  return (
    <>
      <p className="max-w-prose text-sm text-[var(--text-dim)]">
        Every theme derives these roles from its palette. Text roles are contrast-corrected to at
        least 4.5:1 against every surface.
      </p>
      <RoleGrid themeName={theme.name} />
    </>
  );
}

function RadiiPage() {
  return (
    <>
      <div className="flex flex-wrap gap-6">
        {Object.entries(radii).map(([name, value]) => (
          <div key={name} className="grid justify-items-center gap-2 text-sm">
            <div className="size-16 bg-[var(--theme-primary)]" style={{ borderRadius: value }} />
            <span className="font-semibold">{name}</span>
            <span className="font-mono text-xs text-[var(--text-dim)]">{value}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ElevationPage() {
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {elevations.map((level) => (
          <div key={level.token} className="space-y-3">
            <div
              className="h-24 rounded-xl bg-[var(--panel)]"
              style={{ boxShadow: level.token === "none" ? "none" : `var(${level.token})` }}
            />
            <p className="text-sm font-semibold">{level.name}</p>
            <p className="font-mono text-xs text-[var(--text-dim)]">{level.token}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function ThemesPage() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {BUILTIN_THEMES.map((item) => (
          <ThemeCard key={item.name} theme={item} />
        ))}
      </div>
    </>
  );
}

/** Largest tilt toward the pointer, in degrees. */
const MAX_TILT = 10;

/** Tilts the swatch toward a mouse pointer. Styles only, so moving never re-renders. */
function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  event.currentTarget.style.setProperty("--tilt-x", `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x * MAX_TILT * 2).toFixed(2)}deg`);
}

function untilt(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

function Swatch({
  color,
  name,
  className,
  children,
}: {
  color: string;
  name: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className="swatch space-y-2" onPointerMove={tilt} onPointerLeave={untilt}>
      <div className={`swatch-color ${className}`} style={{ background: color }} />
      <p className="text-sm font-semibold">{name}</p>
      <p className="font-mono text-xs text-[var(--text-dim)]">{children}</p>
    </div>
  );
}

function RoleGrid({ themeName }: { themeName: string }) {
  const [values, setValues] = useState<Record<string, string>>({});

  // Read the applied custom properties after the theme changes.
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    setValues(
      Object.fromEntries(
        semanticRoles.map(([token]) => [token, style.getPropertyValue(token).trim()]),
      ),
    );
  }, [themeName]);

  const background = values["--bg"];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {semanticRoles.map(([token, label]) => {
        const value = values[token] ?? "";
        const ratio = background && value ? contrast(value, background).toFixed(2) : null;
        return (
          <Swatch key={token} color={`var(${token})`} name={label} className="h-14">
            {token} {value}
            {ratio && token !== "--bg" ? ` · ${ratio}:1` : ""}
          </Swatch>
        );
      })}
    </div>
  );
}

function ThemeCard({ theme }: { theme: Base16Theme }) {
  const p = theme.palette;
  return (
    <div className="overflow-hidden rounded-xl" style={{ background: p.base00, color: p.base05 }}>
      <div className="flex items-baseline justify-between gap-2 px-4 pt-4">
        <p className="font-semibold">{theme.name}</p>
        <p className="text-xs" style={{ color: p.base04 }}>
          {theme.variant}
        </p>
      </div>
      <div className="grid grid-cols-8 gap-1 p-4" aria-hidden="true">
        {BASE16_KEYS.map((key) => (
          <div
            key={key}
            className="h-6 rounded-sm"
            title={`${key} ${p[key]}`}
            style={{ background: p[key] }}
          />
        ))}
      </div>
    </div>
  );
}
