import { MOCK_ISSUES } from './constants'
import type { CivicIssue } from './types'

const STORAGE_KEY = 'open-lens-civic-issues'

export function loadCivicIssues(): CivicIssue[] {
  if (typeof window === 'undefined') {
    return MOCK_ISSUES
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return MOCK_ISSUES
    }
    const parsed = JSON.parse(raw) as CivicIssue[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : MOCK_ISSUES
  } catch {
    return MOCK_ISSUES
  }
}

export function saveCivicIssues(issues: CivicIssue[]): void {
  if (typeof window === 'undefined') {
    return
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(issues))
}
