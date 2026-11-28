import { defineType, defineField } from 'sanity'
import { CommentIcon } from '@sanity/icons/Comment'

export const testimonial = defineType({
  name: 'testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'authorName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'roleOrPractice',
      type: 'string',
      title: 'Role / Practice',
      description: 'e.g. Lead Dermatologist at Apex Health',
    }),
    defineField({
      name: 'quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'avatar',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
        }),
      ],
    }),
    defineField({
      name: 'rating',
      type: 'number',
      description: 'Star rating (1 to 5)',
      validation: (rule) => rule.min(1).max(5),
    }),
  ],
  preview: {
    select: {
      title: 'authorName',
      subtitle: 'roleOrPractice',
      media: 'avatar',
    },
  },
})
