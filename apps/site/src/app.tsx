import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BUILTIN_THEMES, DEFAULT_THEME } from "@toasty/tokens";
import { applyTheme } from "@toasty/design-web/lib/theme";
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@toasty/design-web/ui/select";
import { TooltipProvider } from "@toasty/design-web/ui/tooltip";
import { componentPages } from "./components";
import { foundationPages } from "./foundations";
import { Link, usePath } from "./router";
import type { Page } from "./section";
import { findTheme, savedTheme, saveTheme } from "./site-theme";

type Group = { slug: string; title: string; pages: Page[] };

const groups: Group[] = [
  { slug: "foundations", title: "Foundations", pages: foundationPages },
  { slug: "components", title: "Components", pages: componentPages },
];

function findPage(path: string): Page | undefined {
  const [, slug, id] = path.split("/");
  return groups.find((group) => group.slug === slug)?.pages.find((page) => page.id === id);
}

export function App() {
  const [themeName, setThemeName] = useState(() => savedTheme().name);
  const theme = findTheme(themeName) ?? DEFAULT_THEME;
  const path = usePath();
  const page = findPage(path);
  const title = path === "/" ? "Design system" : (page?.title ?? "Page not found");
  const heading = useRef<HTMLHeadingElement>(null);
  const firstPath = useRef(path);

  useLayoutEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.title = path === "/" ? "toasty design system" : `${title} · toasty design system`;
    // After in-app navigation, start reading the new page from its heading.
    if (path !== firstPath.current) heading.current?.focus();
  }, [path, title]);

  return (
    <TooltipProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell">
        <aside className="site-sidebar">
          <Link href="/" className="brand-lockup">
            <span className="brand-icon" />
            <span className="brand-wordmark" role="img" aria-label="toasty" />
          </Link>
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
          <nav aria-label="Design system" className="grid gap-6">
            {groups.map((group) => (
              <NavGroup key={group.slug} group={group} />
            ))}
          </nav>
        </aside>
        <main id="main" className="mx-auto w-full max-w-6xl space-y-6 px-6 py-10 lg:px-12">
          <h1 ref={heading} tabIndex={-1} className="display-heading text-[3rem] outline-none">
            {title}
          </h1>
          {path === "/" ? (
            <Overview />
          ) : page ? (
            <page.Content theme={theme} />
          ) : (
            <p className="text-sm text-[var(--text-dim)]">
              Nothing lives at this address.{" "}
              <Link href="/" className="text-[var(--accent)] underline">
                Go to the overview
              </Link>
              .
            </p>
          )}
        </main>
      </div>
    </TooltipProvider>
  );
}

function NavGroup({ group }: { group: Group }) {
  return (
    <div className="grid gap-1">
      <p className="px-2.5 text-xs font-semibold text-[var(--text-dim)]">{group.title}</p>
      {group.pages.map((page) => (
        <Link key={page.id} className="nav-link glow" href={`/${group.slug}/${page.id}`}>
          {page.title}
        </Link>
      ))}
    </div>
  );
}

function Overview() {
  return (
    <div className="space-y-10">
      <p className="max-w-prose text-sm text-[var(--text-dim)]">
        Tokens and web components shared across toasty products. Switch themes to check every
        component in light and dark.
      </p>
      {groups.map((group) => (
        <section key={group.slug} aria-labelledby={`${group.slug}-title`} className="space-y-3">
          <h2 id={`${group.slug}-title`} className="text-xl">
            {group.title}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.pages.map((page) => (
              <li key={page.id}>
                <Link
                  href={`/${group.slug}/${page.id}`}
                  className="block bg-[var(--panel)] p-5 font-semibold hover:bg-[var(--hover)]"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
