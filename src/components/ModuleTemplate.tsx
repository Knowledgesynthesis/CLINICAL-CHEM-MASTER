import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { moduleCatalog } from '@/data/modules'
import { BenchCalculation } from './BenchCalculation'
import { LessonCheckpoint, type LessonCheck } from './LessonCheckpoint'

interface ModuleTemplateProps {
  title: string
  description: string
  icon?: ReactNode
  sections: { title: string, content: ReactNode }[]
  checks: LessonCheck[]
  sources: { title: string, url: string }[]
}

export function ModuleTemplate({
  title, description, icon, sections, checks, sources,
}: ModuleTemplateProps) {
  const { pathname } = useLocation()
  const slug = pathname.split('/').filter(Boolean).pop() ?? ''
  const position = moduleCatalog.findIndex(module => module.id === slug)
  const next = position >= 0 ? moduleCatalog[position + 1] : undefined

  return (
    <article className="max-w-4xl mx-auto space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft aria-hidden="true" size={16} /> All lessons
      </Link>
      <header className="border-b pb-6">
        <div className="flex items-start gap-4">
          {icon && <div aria-hidden="true" className="hidden shrink-0 rounded-xl bg-primary/10 p-3 text-primary sm:block [&>svg]:h-8 [&>svg]:w-8">{icon}</div>}
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
            <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <details className="group">
            <summary className="cursor-pointer text-sm font-semibold">In this lesson</summary>
            <nav aria-label="Lesson contents" className="mt-3">
              <ol className="ml-5 list-decimal space-y-2 text-sm">
                {sections.map((section, index) => (
                  <li key={section.title}><a className="text-primary hover:underline" href={`#lesson-section-${index + 1}`}>{section.title}</a></li>
                ))}
              </ol>
            </nav>
          </details>
          {checks.length > 0 && <a href="#checkpoint" className="text-sm font-semibold text-primary hover:underline">Try the checkpoint</a>}
          {sources.length > 0 && <a href="#lesson-sources" className="text-sm font-semibold text-primary hover:underline">Sources</a>}
        </div>
      </header>

      {sections.map((section, index) => (
        <section
          key={section.title} id={`lesson-section-${index + 1}`}
          aria-labelledby={`lesson-heading-${index + 1}`}
          className="scroll-mt-24 rounded-xl border bg-card p-5 sm:p-7"
        >
          <h2 id={`lesson-heading-${index + 1}`} className="mb-4 text-2xl font-semibold tracking-tight">{section.title}</h2>
          <div className="min-w-0 leading-relaxed [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">{section.content}</div>
        </section>
      ))}

      <BenchCalculation key={'practice-' + slug} slug={slug} />
      {checks.length > 0 && <LessonCheckpoint key={slug} slug={slug} checks={checks} />}

      {sources.length > 0 && (
        <section id="lesson-sources" aria-labelledby="sources-title" className="scroll-mt-24 rounded-xl border p-5 sm:p-7">
          <h2 id="sources-title" className="flex items-center gap-2 text-xl font-semibold">
            <BookOpen aria-hidden="true" size={20} className="text-primary" /> Sources
          </h2>
          <ol className="mt-4 ml-5 list-decimal space-y-2 text-sm leading-relaxed">
            {sources.map(source => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer" className="break-words text-primary underline underline-offset-2">
                  {source.title}<ExternalLink aria-hidden="true" size={13} className="ml-1 inline" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}

      <nav aria-label="Continue learning" className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <Link to="/" className="text-sm font-medium text-primary hover:underline">All lessons</Link>
        <Link to={next ? `/${next.id}` : '/cases'} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          {next ? `Next · ${next.title}` : 'Continue to clinical cases'} <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      </nav>
    </article>
  )
}
