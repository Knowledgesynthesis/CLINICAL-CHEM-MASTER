import type { ComponentProps } from 'react'
import { ModuleTemplate } from './ModuleTemplate'

interface Source {
  title: string
  url: string
}

interface ClinicalSection {
  title: string
  points: { finding: string, interpretation: string }[]
  sources: Source[]
}

type ClinicalLessonProps = Omit<ComponentProps<typeof ModuleTemplate>, 'sections' | 'sources'> & {
  sections: ClinicalSection[]
}

export function ClinicalLesson({ sections, ...props }: ClinicalLessonProps) {
  const allSources = sections.flatMap(section => section.sources)
  const sources = [...new Map(allSources.map(source => [source.url, source])).values()]

  return (
    <ModuleTemplate
      {...props}
      sources={sources}
      sections={sections.map(({ title, points, sources: sectionSources }) => ({
        title,
        content: (
          <div className="space-y-4">
            <dl className="space-y-3">
              {points.map(({ finding, interpretation }) => (
                <div key={finding}>
                  <dt className="font-semibold">{finding}</dt>
                  <dd className="mt-1 leading-relaxed">{interpretation}</dd>
                </div>
              ))}
            </dl>
            <ul aria-label="Evidence for this section" className="space-y-1 text-sm">
              {sectionSources.map(source => (
                <li key={source.url}>
                  <a className="text-primary underline underline-offset-2" href={source.url}>{source.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ),
      }))}
    />
  )
}
