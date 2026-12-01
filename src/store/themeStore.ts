import { create } from 'zustand'

type Theme = 'light' | 'dark'
const preferenceKey = 'clinical-chem-theme'

function initialTheme(): Theme {
  try {
    return window.localStorage.getItem(preferenceKey) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#131b1b' : '#f7f6f2')
}

const theme = initialTheme()
applyTheme(theme)

export const useThemeStore = create<{ theme: Theme; toggleTheme: () => void }>((set) => ({
  theme,
  toggleTheme: () => set(state => {
    const next = state.theme === 'light' ? 'dark' : 'light'
    applyTheme(next)
    try { window.localStorage.setItem(preferenceKey, next) } catch { /* Keep the current page usable when storage is unavailable. */ }
    return { theme: next }
  }),
}))
