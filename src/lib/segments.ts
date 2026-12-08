/**
 * A source document is cut into segments:
 *
 * - `live` segments sit between `<!-- rpp:live -->` and `<!-- /rpp:live -->`. They are copied
 *   into README.md untouched, so GitHub renders them as real, selectable Markdown.
 * - everything else becomes `slice` segments, rendered to images. A slice can start with
 *   `<!-- rpp:slice id="hero" -->` to name it (the name is used for the asset files).
 */
export type Segment =
  | { kind: "slice"; id: string; index: number; source: string }
  | { kind: "live"; index: number; source: string };

const LIVE_OPEN = /^<!--\s*rpp:live\s*-->$/;
const LIVE_CLOSE = /^<!--\s*\/rpp:live\s*-->$/;
const SLICE_MARKER = /^<!--\s*rpp:slice(?:\s+id="([a-z0-9-]+)")?\s*-->$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/**
 * Markers must sit on their own line, and are ignored inside fenced code blocks, so a
 * README can show its own source format in an example.
 */
export function splitSource(source: string): Segment[] {
  const segments: Segment[] = [];
  let sliceCount = 0;
  let liveCount = 0;
  let mode: "slice" | "live" = "slice";
  let buffer: string[] = [];
  let pendingId: string | undefined;
  let fence: string | null = null;

  const flush = () => {
    const text = buffer.join("\n");
    buffer = [];
    if (mode === "live") {
      const live = text.replace(/^\n+|\s+$/g, "");
      if (live) segments.push({ kind: "live", index: ++liveCount, source: live });
      return;
    }
    if (!text.trim()) return;
    sliceCount += 1;
    segments.push({ kind: "slice", id: pendingId ?? `slice-${sliceCount}`, index: sliceCount, source: text.trim() });
    pendingId = undefined;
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
    if (mode === "slice" && LIVE_OPEN.test(trimmed)) {
      flush();
      mode = "live";
    } else if (mode === "live" && LIVE_CLOSE.test(trimmed)) {
      flush();
      mode = "slice";
    } else if (mode === "slice" && SLICE_MARKER.test(trimmed)) {
      flush();
      pendingId = trimmed.match(SLICE_MARKER)?.[1];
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

/** Rough height of a live island as GitHub draws it, in CSS px at 838 px wide. Used only by the map figure. */
export function estimateLiveHeight(source: string): number {
  let height = 0;
  let inFence = false;
  for (const line of source.split("\n")) {
    if (line.startsWith("```")) {
      height += inFence ? 16 : 32;
      inFence = !inFence;
      continue;
    }
    if (inFence) height += 22;
    else if (/^#{1,6}\s/.test(line)) height += 64;
    else if (/^\|/.test(line)) height += line.includes("---") ? 0 : 38;
    else if (!line.trim()) height += 6;
    else height += Math.max(1, Math.ceil(line.length / 105)) * 24 + 6;
  }
  return Math.round(height);
}
