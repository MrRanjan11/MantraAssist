import { defineType, defineField } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'companyName',
      type: 'string',
      initialValue: 'MantraAssist',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'supportEmail',
      type: 'string',
      initialValue: 'contact@mantraassist.com',
    }),
    defineField({
      name: 'contactPhone',
      type: 'string',
    }),
    defineField({
      name: 'address',
      type: 'string',
    }),
    defineField({
      name: 'socialLinks',
      type: 'object',
      fields: [
        defineField({ name: 'twitter', type: 'url', title: 'X (Twitter)' }),
        defineField({ name: 'linkedin', type: 'url', title: 'LinkedIn' }),
        defineField({ name: 'youtube', type: 'url', title: 'YouTube' }),
        defineField({ name: 'instagram', type: 'url', title: 'Instagram' }),
        defineField({ name: 'facebook', type: 'url', title: 'Facebook' }),
      ],
    }),
    defineField({
      name: 'announcement',
      type: 'object',
      title: 'Announcement Banner',
      fields: [
        defineField({ name: 'enabled', type: 'boolean', initialValue: false }),
        defineField({ name: 'message', type: 'string' }),
        defineField({ name: 'link', type: 'url' }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Global Site Settings',
      }
    },
  },
})
