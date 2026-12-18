import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Sportway — Contenuti',

  projectId: 'aztzfmhf',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenuti Sportway')
          .items([
            S.documentTypeListItem('event').title('Eventi'),
            S.documentTypeListItem('promotion').title('Promozioni'),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
