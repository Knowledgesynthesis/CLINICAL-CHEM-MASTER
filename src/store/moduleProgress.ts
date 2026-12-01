import { create } from 'zustand'

const storageKey = 'clinical-chem:module-checks:v1'
type Passed = Record<string, string>

function readPassed(): Passed {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? '{}')
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    return Object.fromEntries(
      Object.entries(saved).filter(([slug, value]) =>
        typeof value === 'string' && value === __LESSON_REVISIONS__[slug]
      )
    )
  } catch {
    return {}
  }
}

interface ModuleProgress {
  passed: Passed
  markPassed: (slug: string) => void
}

export const useModuleProgress = create<ModuleProgress>((set) => ({
  passed: readPassed(),
  markPassed: (slug) => set((state) => {
    const signature = __LESSON_REVISIONS__[slug]
    if (!signature || state.passed[slug] === signature) return state
    const passed = { ...state.passed, [slug]: signature }
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(passed))
    } catch {
      // The current visit can still record results if browser storage is unavailable.
    }
    return { passed }
  }),
}))
