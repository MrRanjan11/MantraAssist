import { defineType, defineField } from 'sanity'
import { SplitVerticalIcon } from '@sanity/icons/SplitVertical'

export const comparison = defineType({
  name: 'comparison',
  title: 'Competitor & Solution Comparison',
  type: 'document',
  icon: SplitVerticalIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Comparison Title',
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
      name: 'targetEntity',
      title: 'Target Competitor or Alternative',
      type: 'string',
      description: 'e.g. Traditional Answering Service, Solution X',
    }),
    defineField({
      name: 'summary',
      title: 'Executive Summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'keyAdvantages',
      title: 'Key MantraAssist Advantages',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'featureMatrix',
      title: 'Comparison Matrix',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'feature', title: 'Feature / Capability', type: 'string' }),
            defineField({ name: 'mantraAssist', title: 'MantraAssist Capability', type: 'string' }),
            defineField({ name: 'alternative', title: 'Alternative / Competitor', type: 'string' }),
          ],
        },
      ],
    }),
  ],
})
