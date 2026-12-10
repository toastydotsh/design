/**
 * Edge refraction for glass surfaces. Each glass element gets an SVG filter whose
 * displacement map is drawn for its exact size and corner radius, so content behind
 * the rim bends like light through a curved edge. Chromium is the only engine that
 * renders SVG filters in backdrop-filter; elsewhere glass keeps its CSS frosting.
 */

type Material = {
  /** Gaussian blur behind the glass, in px. */
  blur: number;
  /** Largest sideways shift at the very rim, in px. */
  shift: number;
  /** Width of the curved band along the edge, in px. */
  bezel: number;
};

const OVERLAY: Material = { blur: 14, shift: 26, bezel: 22 };
const CONTROL: Material = { blur: 5, shift: 10, bezel: 10 };

/** Glass surfaces and the material each one uses. Order matters: first match wins. */
const SURFACES: [selector: string, material: Material][] = [
  [
    [
      ".glass-surface",
      '[data-slot="menu-popup"]',
      '[data-slot="menu-sub-content"]',
      '[data-slot="select-surface"]',
      '[data-slot="popover-popup"]',
      '[data-slot="autocomplete-surface"]',
      '[data-slot="dialog-popup"]',
      '[data-slot="alert-dialog-popup"]',
    ].join(", "),
    OVERLAY,
  ],
  [
    [
      '[data-slot="button"][data-variant="outline"]:not([aria-pressed="true"])',
      '[data-slot="button"][data-variant="secondary"]:not([aria-pressed="true"])',
      '[data-slot="tabs-list"][data-variant="default"]',
      '[data-slot="toggle-group"][data-variant="default"]',
    ].join(", "),
    CONTROL,
  ],
];
const ALL_SURFACES = SURFACES.map(([selector]) => selector).join(", ");
const SVG_NS = "http://www.w3.org/2000/svg";

export function supportsRefraction(): boolean {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } })
    .userAgentData?.brands;
  const chromium = brands?.some((entry) => entry.brand === "Chromium") ?? false;
  const reduced =
    matchMedia("(prefers-reduced-transparency: reduce)").matches ||
    matchMedia("(forced-colors: active)").matches;
  return chromium && !reduced;
}

/** Distance into a rounded rectangle from its edge, and the outward edge normal. */
function edgeAt(x: number, y: number, width: number, height: number, radius: number) {
  const coreX = Math.min(Math.max(x, radius), width - radius);
  const coreY = Math.min(Math.max(y, radius), height - radius);
  const dx = x - coreX;
  const dy = y - coreY;
  const fromCore = Math.hypot(dx, dy);
  if (fromCore > 0) return { depth: radius - fromCore, nx: dx / fromCore, ny: dy / fromCore };

  // Inside the straight-edged core: the nearest side gives the normal.
  const sides = [
    { depth: x, nx: -1, ny: 0 },
    { depth: width - x, nx: 1, ny: 0 },
    { depth: y, nx: 0, ny: -1 },
    { depth: height - y, nx: 0, ny: 1 },
  ];
  return sides.reduce((nearest, side) => (side.depth < nearest.depth ? side : nearest));
}

/** Red and green encode horizontal and vertical shift; 128 means no shift. */
function displacementMap(width: number, height: number, radius: number, bezel: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const { depth, nx, ny } = edgeAt(x + 0.5, y + 0.5, width, height, radius);
      const t = Math.min(Math.max(depth / bezel, 0), 1);
      // Convex profile: strongest bend at the rim, flat by the end of the bezel.
      const strength = (1 - t) ** 2;
      const index = (y * width + x) * 4;
      // Sample inward from the rim, which stretches nearby content toward the edge.
      image.data[index] = 128 - nx * strength * 127;
      image.data[index + 1] = 128 - ny * strength * 127;
      image.data[index + 2] = 128;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function filterDefinitions(): SVGDefsElement {
  const existing = document.querySelector<SVGDefsElement>("#glass-refraction-filters defs");
  if (existing) return existing;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.id = "glass-refraction-filters";
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  const defs = document.createElementNS(SVG_NS, "defs");
  svg.appendChild(defs);
  document.body.appendChild(svg);
  return defs;
}

const filters = new Map<string, string>();

/** One filter per size, radius and material, shared by every element that matches. */
function filterFor(width: number, height: number, radius: number, material: Material): string {
  const key = `${width}x${height}r${radius}b${material.blur}s${material.shift}w${material.bezel}`;
  const existing = filters.get(key);
  if (existing) return existing;

  const id = `glass-refraction-${filters.size}`;
  const bezel = Math.min(material.bezel, width / 2, height / 2);
  const filter = document.createElementNS(SVG_NS, "filter");
  filter.id = id;
  filter.setAttribute("x", "0");
  filter.setAttribute("y", "0");
  filter.setAttribute("width", String(width));
  filter.setAttribute("height", String(height));
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("primitiveUnits", "userSpaceOnUse");
  filter.setAttribute("color-interpolation-filters", "sRGB");
  filter.innerHTML = `
    <feGaussianBlur in="SourceGraphic" stdDeviation="${material.blur}" result="blurred" />
    <feImage href="${displacementMap(width, height, radius, bezel)}" x="0" y="0"
      width="${width}" height="${height}" preserveAspectRatio="none" result="map" />
    <feDisplacementMap in="blurred" in2="map" scale="${material.shift * 2}"
      xChannelSelector="R" yChannelSelector="G" result="refracted" />
    <feColorMatrix in="refracted" type="saturate" values="1.5" />`;
  filterDefinitions().appendChild(filter);
  filters.set(key, id);
  return id;
}

function refract(element: HTMLElement): void {
  const material = SURFACES.find(([selector]) => element.matches(selector))?.[1];
  const width = Math.round(element.offsetWidth);
  const height = Math.round(element.offsetHeight);
  if (!material || width < 2 || height < 2) {
    element.style.removeProperty("backdrop-filter");
    return;
  }
  const corner = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
  const radius = Math.min(corner, width / 2, height / 2);
  const id = filterFor(width, height, Math.round(radius), material);
  element.style.setProperty("backdrop-filter", `url(#${id})`);
}

/**
 * Refract every glass surface under root, including ones added later such as menus
 * that open in portals. Returns a function that stops and removes the effect.
 */
export function startRefraction(root: ParentNode = document): () => void {
  if (!supportsRefraction()) return () => {};

  const tracked = new Set<HTMLElement>();
  const resizes = new ResizeObserver((entries) => {
    for (const entry of entries) refract(entry.target as HTMLElement);
  });

  const scan = () => {
    for (const element of root.querySelectorAll<HTMLElement>(ALL_SURFACES)) {
      if (tracked.has(element)) continue;
      tracked.add(element);
      resizes.observe(element);
      refract(element);
    }
    for (const element of tracked) {
      if (element.isConnected && element.matches(ALL_SURFACES)) continue;
      // Pressed buttons and detached popups drop the effect.
      resizes.unobserve(element);
      element.style.removeProperty("backdrop-filter");
      tracked.delete(element);
    }
  };

  scan();
  const mutations = new MutationObserver(scan);
  mutations.observe(root instanceof Document ? root.body : (root as Node), {
    attributes: true,
    attributeFilter: ["aria-pressed", "data-variant"],
    childList: true,
    subtree: true,
  });

  return () => {
    mutations.disconnect();
    resizes.disconnect();
    for (const element of tracked) element.style.removeProperty("backdrop-filter");
    tracked.clear();
  };
}
