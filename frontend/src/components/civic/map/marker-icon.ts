import { CATEGORY_COLORS } from '@/lib/civic/constants'
import type { CivicIssue } from '@/lib/civic/types'

export function createIssueMarkerHtml(issue: CivicIssue): string {
  const color = CATEGORY_COLORS[issue.category] ?? CATEGORY_COLORS.Other

  return `
    <div
      title="${escapeHtml(issue.title)}"
      style="
        width: 28px;
        height: 28px;
        border-radius: 50% 50% 50% 0;
        background: ${color};
        transform: rotate(-45deg);
        border: 2px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.35);
      "
    ></div>
  `
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}
