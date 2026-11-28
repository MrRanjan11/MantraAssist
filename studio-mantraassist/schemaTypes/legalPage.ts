import { defineType, defineField } from 'sanity'
import { LockIcon } from '@sanity/icons/Lock'

export const legalPage = defineType({
  name: 'legalPage',
  title: 'Legal & Compliance Policy',
  type: 'document',
  icon: LockIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Policy Title',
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
      name: 'lastUpdated',
      title: 'Last Updated Date',
      type: 'date',
    }),
    defineField({
      name: 'summary',
      title: 'Summary / Purpose',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'content',
      title: 'Policy Content',
      type: 'blockContent',
    }),
  ],
})
