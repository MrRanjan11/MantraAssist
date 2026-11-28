import { defineType, defineField } from 'sanity'
import { ActivityIcon } from '@sanity/icons/Activity'

export const specialty = defineType({
  name: 'specialty',
  title: 'Specialty / Practice Type',
  type: 'document',
  icon: ActivityIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Specialty Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'badge',
      title: 'Category Badge',
      type: 'string',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'keyBenefits',
      title: 'Key Clinical Benefits',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Benefit Title', type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: 'commonProcedures',
      title: 'Common Procedures & Appointment Types Supported',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ctaText',
      title: 'Call to Action Text',
      type: 'string',
      initialValue: 'Schedule a Specialty Demo',
    }),
  ],
})
