import { Moon, Sun } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { Button } from '@/components/ui/button'

export function Settings() {
  const { theme, toggleTheme } = useThemeStore()
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <h1 className="text-4xl font-semibold tracking-tight">Settings</h1>
      <section className="space-y-4 rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Appearance</h2>
        <Button type="button" variant="outline" onClick={toggleTheme} aria-pressed={theme === 'dark'} className="gap-2">
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />} Dark mode
        </Button>
      </section>
      <section className="space-y-3 rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Your study session</h2>
        <p className="text-muted-foreground">This tab remembers passed module checkpoints and assessment answers when you refresh. Your theme preference carries over to future visits.</p>
        <p className="text-muted-foreground">After your first online visit and the offline download finishes, you can reopen lessons, cases and the assessment without a connection. External references need internet access.</p>
      </section>
    </div>
  )
}
