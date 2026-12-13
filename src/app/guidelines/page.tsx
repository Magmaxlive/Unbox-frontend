import type { Metadata } from 'next'
import SectionHeading from '@/components/common/SectionHeading'
import {
  GUIDELINES_APPROVED,
  guidelineSections,
  guidelinesIntro,
} from '@/data/guidelines'
import { seoFields } from '@/lib/seo'
import { DASHBOARD_URL } from '@/lib/site'

const s = seoFields({
  title: 'Contributor guidelines',
  description: 'How to contribute videos and blogs to Unbox, and what we publish.',
  path: '/guidelines',
})

export const metadata: Metadata = {
  title: s.title,
  description: s.description,
  alternates: s.alternates,
  twitter: s.twitter,
  openGraph: { type: 'website', ...s.og },
  // keep the draft out of search results until the text is approved
  ...(GUIDELINES_APPROVED ? {} : { robots: { index: false, follow: true } }),
}

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen bg-white px-8 py-20 text-ink">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14">
        <SectionHeading
          eyebrow="Guidelines"
          eyebrowBg="bg-cyan"
          main={
            <h1>
              How to <span className="text-violet-deep">contribute.</span>
            </h1>
          }
          description={guidelinesIntro}
        />

        <div className="flex max-w-3xl flex-col gap-12">
          {guidelineSections.map((section, index) => (
            <section key={section.title} className="flex flex-col gap-4">
              <h2 className="flex items-baseline gap-4 font-heading text-2xl uppercase">
                <span className="text-violet-deep">0{index + 1}</span>
                {section.title}
              </h2>
              <ul className="flex list-disc flex-col gap-2 pl-6 text-lg leading-relaxed text-ink/85">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 bg-violet p-8">
          <h2 className="font-heading text-2xl uppercase text-white">Ready to contribute?</h2>
          <a
            href={`${DASHBOARD_URL}/register`}
            className="bg-ink px-6 py-4 font-heading text-sm uppercase tracking-widest text-white transition-colors hover:bg-black"
          >
            Become a contributor
          </a>
        </div>
      </div>
    </div>
  )
}