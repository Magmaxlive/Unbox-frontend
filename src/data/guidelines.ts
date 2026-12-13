// DRAFT: wording pending approval from the manager.
// Change the text here; the page layout does not need to change.
// When the text is approved, set GUIDELINES_APPROVED to true so the page
// appears in search results and in the sitemap.
export const GUIDELINES_APPROVED = true

export type GuidelineSection = {
  title: string
  items: string[]
}

export const guidelinesIntro =
  'Unbox is a home for short, honest stories from across New Zealand. These guidelines explain what we publish and how contributing works.'

export const guidelineSections: GuidelineSection[] = [
  {
    title: 'Becoming a contributor',
    items: [
      'Create an account and confirm your email address.',
      'Our team approves every new contributor before they can submit.',
      'Your name appears publicly next to the stories you publish.',
    ],
  },
  {
    title: 'Videos',
    items: [
      'Upload an MP4 or MOV file that is 60 seconds or shorter.',
      'Or link a video from YouTube, Vimeo, TikTok or Instagram. Use the full link, not a shortened one.',
      'Every video needs a topic, a thumbnail image and a short description.',
      'Images can be JPEG, PNG or WebP, up to 10 MB.',
    ],
  },
  {
    title: 'Blogs',
    items: [
      'Choose a topic and add a cover image.',
      'Write in your own words and give readers the context they need.',
      'Images in your text should follow the same rules as thumbnails.',
    ],
  },
  {
    title: 'What you share',
    items: [
      'Only share work that is yours, or that you have permission to share.',
      'Get consent from people who are clearly identifiable in your story, and take extra care with children.',
      'Tell the truth. Check your facts and do not mislead.',
      'We do not publish hate, harassment, explicit material or content that puts people at risk.',
    ],
  },
  {
    title: 'Review and publishing',
    items: [
      'Our team reviews every submission before it is published.',
      'If we cannot publish a story, we will tell you why. You can edit it and send it again.',
      'We may edit, archive or remove published stories when needed.',
    ],
  },
]