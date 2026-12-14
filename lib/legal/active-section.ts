/**
 * Which section of a long document the reader is on, for the table of contents.
 * tops: each section's top edge relative to the viewport, in document order.
 * readingLine: distance from the viewport top (below the sticky header) where a
 * section counts as reached. At the end of the page the last section is active,
 * since a short final section may never reach the line.
 */
export function activeSectionIndex(tops: readonly number[], readingLine: number, atPageEnd: boolean): number {
  if (tops.length === 0) return -1;
  if (atPageEnd) return tops.length - 1;
  let active = 0;
  for (let index = 0; index < tops.length; index++) {
    if (tops[index] <= readingLine) active = index;
    else break;
  }
  return active;
}
