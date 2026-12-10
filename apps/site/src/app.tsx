import { useLayoutEffect, useState } from "react";
import { BUILTIN_THEMES, DEFAULT_THEME } from "@cocodes/tokens";
import { applyShape, type Shape } from "@cocodes/design-web/lib/shape";
import { applyTheme } from "@cocodes/design-web/lib/theme";
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@cocodes/design-web/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@cocodes/design-web/ui/toggle-group";
import { TooltipProvider } from "@cocodes/design-web/ui/tooltip";
import { Components, componentSections } from "./components";
import { Foundations, foundationSections } from "./foundations";
import type { SectionLink } from "./section";
import { findTheme, savedShape, saveShape, savedTheme, saveTheme } from "./site-preferences";

export function App() {
  const [themeName, setThemeName] = useState(() => savedTheme().name);
  const theme = findTheme(themeName) ?? DEFAULT_THEME;
  const [shape, setShape] = useState<Shape>(savedShape);

  useLayoutEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  useLayoutEffect(() => {
    applyShape(shape);
    saveShape(shape);
  }, [shape]);

  return (
    <TooltipProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell">
        <aside className="site-sidebar">
          <div className="brand-lockup">
            <span className="brand-wordmark" role="img" aria-label="co.codes" />
          </div>
          <div className="mb-6 grid gap-2">
            <label htmlFor="theme" className="text-xs text-[var(--text-dim)]">
              Theme
            </label>
            <Select value={theme.name} onValueChange={(value) => value && setThemeName(value)}>
              <SelectTrigger id="theme" size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                {(["light", "dark"] as const).map((variant) => (
                  <SelectGroup key={variant}>
                    <SelectGroupLabel className="capitalize">{variant}</SelectGroupLabel>
                    {BUILTIN_THEMES.filter((item) => item.variant === variant).map((item) => (
                      <SelectItem key={item.name} value={item.name}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                ))}
              </SelectPopup>
            </Select>
          </div>
          <div className="mb-6 grid gap-2">
            <span id="shape-label" className="text-xs text-[var(--text-dim)]">
              Shape
            </span>
            <ToggleGroup
              aria-labelledby="shape-label"
              size="sm"
              value={[shape]}
              onValueChange={(value) => {
                const next = value[0] as Shape | undefined;
                if (next) setShape(next);
              }}
            >
              <ToggleGroupItem value="pill">Pill</ToggleGroupItem>
              <ToggleGroupItem value="rounded">Rounded</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <nav aria-label="Design system" className="grid gap-6">
            <NavGroup title="Foundations" links={foundationSections} />
            <NavGroup title="Components" links={componentSections} />
          </nav>
        </aside>
        <main id="main" className="mx-auto w-full max-w-6xl space-y-16 px-6 py-10 lg:px-12">
          <header className="space-y-3">
            <h1 className="display-heading text-[3rem]">Design system</h1>
            <p className="max-w-prose text-sm text-[var(--text-dim)]">
              Tokens and web components shared across co.codes products. Switch themes to check
              every component against each palette.
            </p>
          </header>
          <Foundations theme={theme} />
          <Components />
        </main>
      </div>
    </TooltipProvider>
  );
}

function NavGroup({ title, links }: { title: string; links: SectionLink[] }) {
  return (
    <div className="grid gap-1">
      <p className="px-2.5 text-xs font-semibold text-[var(--text-dim)]">{title}</p>
      {links.map((link) => (
        <a key={link.id} className="nav-link" href={`#${link.id}`}>
          {link.title}
        </a>
      ))}
    </div>
  );
}
