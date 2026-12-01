import { defineType, defineField, defineArrayMember } from 'sanity'
import { CaseIcon } from '@sanity/icons/Case'

export const career = defineType({
  name: 'career',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Job Title',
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
      name: 'department',
      type: 'string',
      description: 'e.g. Engineering, AI Research, Clinical Operations, Sales',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      type: 'string',
      description: 'e.g. Remote (US / Global), San Francisco, CA',
      initialValue: 'Remote',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'employmentType',
      type: 'string',
      options: {
        list: [
          { title: 'Full-time', value: 'full-time' },
          { title: 'Part-time', value: 'part-time' },
          { title: 'Contract', value: 'contract' },
        ],
      },
      initialValue: 'full-time',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'requirements',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'isActive',
      type: 'boolean',
      title: 'Open for Applications',
      initialValue: true,
    }),
    defineField({
      name: 'applyUrl',
      type: 'url',
      title: 'Application URL / Form Link',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'department',
    },
  },
})
