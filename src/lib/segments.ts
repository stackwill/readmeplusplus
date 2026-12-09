/**
 * A source document is cut into segments:
 *
 * - `live` segments sit between `<!-- rpp:live -->` and `<!-- /rpp:live -->`. They are copied
 *   into README.md untouched, so GitHub renders them as real, selectable Markdown.
 * - everything else becomes `slice` segments, rendered to images. A slice can start with
 *   `<!-- rpp:slice id="hero" -->` to name it (the name is used for the asset files).
 * - `<!-- rpp:style -->` ... `<!-- /rpp:style -->` holds CSS shared by every slice. It is
 *   never a segment and never reaches README.md: see `extractStyles`.
 */
export type Segment =
  | { kind: "slice"; id: string; index: number; source: string; anchor?: string; /** Loop length in seconds: the slice ships as an animated GIF. */ animate?: number }
  | { kind: "live"; index: number; source: string };

const LIVE_OPEN = /^<!--\s*rpp:live\s*-->$/;
const LIVE_CLOSE = /^<!--\s*\/rpp:live\s*-->$/;
const SLICE_MARKER = /^<!--\s*rpp:slice((?:\s+[a-z]+="[^"]*")*)\s*-->$/;

/** `id="hero" anchor="top" animate="6s"`, in any order. */
function sliceAttributes(raw: string): { id?: string; anchor?: string; animate?: number } {
  const attrs = Object.fromEntries(Array.from(raw.matchAll(/([a-z]+)="([^"]*)"/g), (m) => [m[1], m[2]]));
  const name = (value?: string) => (value && /^[a-z0-9-]+$/.test(value) ? value : undefined);
  let animate: number | undefined;
  if (attrs.animate !== undefined) {
    const match = attrs.animate.match(/^(\d+(?:\.\d+)?)(ms|s)?$/);
    if (!match) throw new Error(`rpp:slice animate="${attrs.animate}" must be a length such as "6s".`);
    animate = Number(match[1]) / (match[2] === "ms" ? 1000 : 1);
    if (animate < 0.5 || animate > 12) throw new Error(`rpp:slice animate="${attrs.animate}": keep loops between 0.5s and 12s.`);
  }
  return { id: name(attrs.id), anchor: name(attrs.anchor), animate };
}
const STYLE_OPEN = /^<!--\s*rpp:style\s*-->$/;
const STYLE_CLOSE = /^<!--\s*\/rpp:style\s*-->$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/**
 * Markers must sit on their own line, and are ignored inside fenced code blocks, so a
 * README can show its own source format in an example.
 */
export function splitSource(source: string): Segment[] {
  const segments: Segment[] = [];
  let sliceCount = 0;
  let liveCount = 0;
  let mode: "slice" | "live" | "style" = "slice";
  let buffer: string[] = [];
  let pendingId: string | undefined;
  let pendingAnchor: string | undefined;
  let pendingAnimate: number | undefined;
  let fence: string | null = null;

  const flush = () => {
    const text = buffer.join("\n");
    buffer = [];
    if (mode === "live") {
      const live = text.replace(/^\n+|\s+$/g, "");
      if (live) segments.push({ kind: "live", index: ++liveCount, source: live });
      return;
    }
    // A slice of nothing but HTML comments (notes to the editor) would render as an empty image.
    if (!text.replace(/<!--[\s\S]*?-->/g, "").trim()) {
      pendingId = undefined;
      pendingAnchor = undefined;
      pendingAnimate = undefined;
      return;
    }
    sliceCount += 1;
    segments.push({ kind: "slice", id: pendingId ?? `slice-${sliceCount}`, index: sliceCount, source: text.trim(), ...(pendingAnchor ? { anchor: pendingAnchor } : {}), ...(pendingAnimate ? { animate: pendingAnimate } : {}) });
    pendingId = undefined;
    pendingAnimate = undefined;
    pendingAnchor = undefined;
  };

  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const fenceMatch = line.match(FENCE);
    if (fence) {
      if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length && !line.trim().slice(fenceMatch[1].length).trim()) fence = null;
      buffer.push(line);
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1];
      buffer.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (mode === "style") {
      if (STYLE_CLOSE.test(trimmed)) mode = "slice";
      continue;
    }
    if (mode === "slice" && STYLE_OPEN.test(trimmed)) {
      flush();
      mode = "style";
    } else if (mode === "slice" && LIVE_OPEN.test(trimmed)) {
      flush();
      mode = "live";
    } else if (mode === "live" && LIVE_CLOSE.test(trimmed)) {
      flush();
      mode = "slice";
    } else if (mode === "slice" && SLICE_MARKER.test(trimmed)) {
      flush();
      const attrs = sliceAttributes(trimmed.match(SLICE_MARKER)?.[1] ?? "");
      pendingId = attrs.id;
      pendingAnchor = attrs.anchor;
      pendingAnimate = attrs.animate;
    } else {
      buffer.push(line);
    }
  }

  if (mode === "live") throw new Error("Found <!-- rpp:live --> without a matching <!-- /rpp:live -->.");
  flush();

  const ids = new Set<string>();
  for (const segment of segments) {
    if (segment.kind !== "slice") continue;
    if (ids.has(segment.id)) throw new Error(`Duplicate slice id "${segment.id}".`);
    ids.add(segment.id);
  }

  return segments;
}

/**
 * CSS from every `<!-- rpp:style -->` block, joined, with any `<style>` tags removed. Markers
 * inside fenced code blocks are ignored, like every other marker.
 */
export function extractStyles(source: string): string {
  const css: string[] = [];
  let inStyle = false;
  let fence: string | null = null;
  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const trimmed = line.trim();
    if (!inStyle) {
      const fenceMatch = line.match(FENCE);
      if (fence) {
        if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) fence = null;
        continue;
      }
      if (fenceMatch) {
        fence = fenceMatch[1];
        continue;
      }
      if (STYLE_OPEN.test(trimmed)) inStyle = true;
      continue;
    }
    if (STYLE_CLOSE.test(trimmed)) {
      inStyle = false;
      continue;
    }
    css.push(line);
  }
  if (inStyle) throw new Error("Unclosed <!-- rpp:style --> block: add <!-- /rpp:style -->.");
  return css.join("\n").replace(/<\/?style[^>]*>/gi, "").trim();
}
