import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import { resolve } from './presentation/resolve'

export default defineConfig({
  name: 'default',
  title: 'MantraAssist Studio',
  projectId: 'eu4lo2e5',
  dataset: 'production',
  plugins: [
    structureTool(),
    presentationTool({
      resolve,
      previewUrl: {
        initial:
          process.env.SANITY_STUDIO_PREVIEW_URL ||
          'https://mantraassist.vercel.app',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
      allowOrigins: [
        'https://mantraassist.vercel.app',
        'https://mantraassist.com',
        'http://localhost:*',
      ],
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
