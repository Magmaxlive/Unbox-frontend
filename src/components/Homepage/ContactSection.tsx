import React from 'react'
import SectionHeading from '../common/SectionHeading'
import Image from 'next/image'
import { DASHBOARD_URL } from '@/lib/site'
import Link from 'next/link'

const steps = [
  {
    title: 'Create your account',
    text: 'Sign up as a contributor. It only takes a minute.',
  },
  {
    title: 'Confirm and get approved',
    text: 'Verify your email. Our team reviews every new contributor before you can submit.',
  },
  {
    title: 'Send in your story',
    text: 'Upload a video or write a blog from your dashboard. We review it, then publish.',
  },
]

function ContactSection() {
  return (
    <div className='bg-ink px-8 py-20 scroll-mt-25' id='pitchStory'>
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-15 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
            <SectionHeading eyebrow='Your turn' eyebrowBg='bg-volt' main={
            <div className='text-white'>Got a story? <span className="text-volt">unbox</span> <span className="text-cyan">it.</span> </div>
        } />
            <p className="text-soft  max-w-sm">Tell us what&apos;s happening in your street, your community or your feed. If it can be told in sixty seconds, we want to hear it.</p>
            <div className="relative aspect-[16/9] mt-4 -mx-8 tablet:mx-0">
                <Image src='/images/collage.webp' fill alt='Collage' className='object-contain scale-100' />
            </div>
        </div>

        <div className="flex flex-col gap-8 bg-violet p-8 tablet:self-start">
          <h3 className="font-heading text-xs uppercase tracking-widest text-white">
            How it works
          </h3>

          <ol className="flex flex-col">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-5 border-t-2 border-soft/40 py-5 first:border-t-0 first:pt-0"
              >
                <span className="font-heading text-xl text-volt">0{index + 1}</span>
                <div className="flex flex-col gap-1">
                  <h4 className="font-heading uppercase text-white">{step.title}</h4>
                  <p className="text-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col items-center justify-center gap-4">
            <a
              href={`${DASHBOARD_URL}/register`}
              target='_blank'
              className="w-full bg-ink px-6 py-4 text-center font-heading text-sm uppercase tracking-widest text-white transition-colors hover:bg-black"
            >
              Become a contributor
            </a>
            <a
              href={`${DASHBOARD_URL}/login`}
              target='_blank'
              className="text-sm text-white underline underline-offset-4 hover:text-volt"
            >
              Already a contributor? Log in
            </a>
          <Link
            href="/guidelines"
            className="text-sm text-soft underline underline-offset-4 hover:text-volt"
          >
            Read the contributor guidelines
          </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSection
