import { useEffect, useState } from "react";
import {
  BASE16_KEYS,
  BUILTIN_THEMES,
  brandColors,
  contrast,
  fontFamilies,
  radii,
  type Base16Theme,
} from "@cocodes/tokens";
import chevrons from "@cocodes/design-web/assets/brand/motif-chevrons.svg?url";
import slashes from "@cocodes/design-web/assets/brand/motif-slashes.svg?url";
import { Button } from "@cocodes/design-web/ui/button";
import { Tabs, TabsList, TabsTab } from "@cocodes/design-web/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@cocodes/design-web/ui/toggle-group";
import { Example, Section, type SectionLink } from "./section";

export const foundationSections: SectionLink[] = [
  { id: "brand", title: "Brand" },
  { id: "typography", title: "Typography" },
  { id: "color-roles", title: "Color roles" },
  { id: "radii", title: "Radii" },
  { id: "elevation", title: "Elevation" },
  { id: "glass", title: "Glass" },
  { id: "themes", title: "Themes" },
];

const brandSwatches = [
  { name: "Electric Violet", value: brandColors.electricViolet },
  { name: "Eerie Black", value: brandColors.eerieBlack },
  { name: "White Smoke", value: brandColors.whiteSmoke },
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
  { name: "Buttons", token: "--shadow-control" },
  { name: "Cards", token: "--shadow-card" },
  { name: "Overlays", token: "--shadow-overlay" },
] as const;

export function Foundations({ theme }: { theme: Base16Theme }) {
  return (
    <>
      <Section {...foundationSections[0]!}>
        <Example label="Wordmark and icon">
          <div className="flex flex-wrap items-center gap-8">
            <span className="brand-wordmark" role="img" aria-label="co.codes" />
            <span className="brand-icon" role="img" aria-label="co.codes icon" />
          </div>
        </Example>
        <Example label="Identity colors">
          <div className="grid gap-4 sm:grid-cols-3">
            {brandSwatches.map((swatch) => (
              <Swatch key={swatch.name} name={swatch.name} value={swatch.value} />
            ))}
          </div>
        </Example>
        <Example label="Motifs">
          <div className="grid gap-4 sm:grid-cols-2">
            <Motif url={chevrons} />
            <Motif url={slashes} />
          </div>
        </Example>
      </Section>

      <Section {...foundationSections[1]!}>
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
      </Section>

      <Section {...foundationSections[2]!}>
        <p className="max-w-prose text-sm text-[var(--text-dim)]">
          Every theme derives these roles from its palette. Text roles are contrast-corrected to at
          least 4.5:1 against every surface.
        </p>
        <RoleGrid themeName={theme.name} />
      </Section>

      <Section {...foundationSections[3]!}>
        <div className="flex flex-wrap gap-6">
          {Object.entries(radii).map(([name, value]) => (
            <div key={name} className="grid justify-items-center gap-2 text-sm">
              <div className="size-16 bg-[var(--theme-primary)]" style={{ borderRadius: value }} />
              <span className="font-semibold">{name}</span>
              <span className="font-mono text-xs text-[var(--text-dim)]">{value}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section {...foundationSections[4]!}>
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
      </Section>

      <Section {...foundationSections[5]!}>
        <p className="max-w-prose text-sm text-[var(--text-dim)]">
          Floating layers, selection lenses and buttons are glass. Fields, cards and reading
          surfaces stay solid.
        </p>
        <GlassStage />
      </Section>

      <Section {...foundationSections[6]!}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {BUILTIN_THEMES.map((item) => (
            <ThemeCard key={item.name} theme={item} />
          ))}
        </div>
      </Section>
    </>
  );
}

/** Real components over a busy brand backdrop, so the blur and highlights are visible. */
function GlassStage() {
  return (
    <div className="glass-stage">
      <div className="glass-stage-backdrop" aria-hidden="true">
        <span className="glass-stage-motif" style={{ maskImage: `url("${slashes}")` }} />
        <span className="display-heading">co.codes</span>
        <span className="glass-stage-motif" style={{ maskImage: `url("${chevrons}")` }} />
      </div>
      <div className="glass-stage-content">
        <div className="glass-surface glass-stage-toolbar">
          <Tabs defaultValue="code">
            <TabsList>
              <TabsTab value="code">Code</TabsTab>
              <TabsTab value="issues">Issues</TabsTab>
              <TabsTab value="reviews">Reviews</TabsTab>
            </TabsList>
          </Tabs>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">Clear glass</Button>
            <Button variant="secondary">Secondary</Button>
            <Button>Tinted glass</Button>
          </div>
        </div>
        <ToggleGroup defaultValue={["unified"]} aria-label="Diff layout">
          <ToggleGroupItem value="unified">Unified</ToggleGroupItem>
          <ToggleGroupItem value="split">Split</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="space-y-2">
      <div
        className="h-20 rounded-lg shadow-[inset_0_0_0_1px_var(--theme-input)]"
        style={{ background: value }}
      />
      <p className="text-sm font-semibold">{name}</p>
      <p className="font-mono text-xs text-[var(--text-dim)]">{value}</p>
    </div>
  );
}

function Motif({ url }: { url: string }) {
  return (
    <div
      aria-hidden="true"
      className="h-32 rounded-lg bg-[var(--brand-logo)]"
      style={{
        maskImage: `url("${url}")`,
        maskPosition: "center",
        maskSize: "contain",
        maskRepeat: "no-repeat",
      }}
    />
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
          <div key={token} className="space-y-2">
            <div
              className="h-14 rounded-lg shadow-[inset_0_0_0_1px_var(--theme-input)]"
              style={{ background: `var(${token})` }}
            />
            <p className="text-sm font-semibold">{label}</p>
            <p className="font-mono text-xs text-[var(--text-dim)]">
              {token} {value}
              {ratio && token !== "--bg" ? ` · ${ratio}:1` : ""}
            </p>
          </div>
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
