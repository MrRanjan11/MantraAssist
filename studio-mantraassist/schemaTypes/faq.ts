import { defineType, defineField } from 'sanity'
import { HelpCircleIcon } from '@sanity/icons/HelpCircle'

export const faq = defineType({
  name: 'faq',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'question',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'answer',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      description: 'e.g. Pricing, Voice AI, Security, EHR Integration',
    }),
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
  },
})
