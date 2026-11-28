import { defineType, defineField } from 'sanity'
import { TagIcon } from '@sanity/icons/Tag'

export const category = defineType({
  name: 'category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
    }),
  ],
})
