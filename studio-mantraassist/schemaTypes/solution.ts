import { defineType, defineField, defineArrayMember } from 'sanity'
import { SparklesIcon } from '@sanity/icons/Sparkles'

export const solution = defineType({
  name: 'solution',
  type: 'document',
  icon: SparklesIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'e.g. AI Receptionist, Voice AI, Value-Based Care',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'badge',
      type: 'string',
      description: 'e.g. AI EMPLOYEES FOR HEALTHCARE',
    }),
    defineField({
      name: 'heroHeadline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubheadline',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'metrics',
      type: 'array',
      description: 'Key statistics (e.g. 70% Automated, 98% Accuracy)',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'value', type: 'string', title: 'Value (e.g. 70%)', validation: (rule) => rule.required() }),
            defineField({ name: 'label', type: 'string', title: 'Label (e.g. Task Automation)', validation: (rule) => rule.required() }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'features',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'ctaText',
      type: 'string',
      description: 'e.g. Request a Demo, Book a Demo',
      initialValue: 'Request a Demo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'heroHeadline',
    },
  },
})
