import { defineType, defineField } from 'sanity'
import { PlugIcon } from '@sanity/icons/Plug'

export const integration = defineType({
  name: 'integration',
  title: 'EHR & Systems Integration',
  type: 'document',
  icon: PlugIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'EHR / Software Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Integration Category',
      type: 'string',
      options: {
        list: [
          { title: 'Electronic Health Record (EHR/EMR)', value: 'ehr' },
          { title: 'Practice Management System (PMS)', value: 'pms' },
          { title: 'Medical Billing & Clearinghouse', value: 'billing' },
          { title: 'Telehealth Platform', value: 'telehealth' },
        ],
      },
      initialValue: 'ehr',
    }),
    defineField({
      name: 'summary',
      title: 'Integration Summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'syncCapabilities',
      title: 'Sync Capabilities',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'status',
      title: 'Connection Status',
      type: 'string',
      options: {
        list: [
          { title: 'Direct Bi-Directional API', value: 'live' },
          { title: 'FHIR / HL7 Compliant', value: 'fhir' },
          { title: 'Custom Connector Available', value: 'custom' },
        ],
      },
      initialValue: 'live',
    }),
  ],
})
