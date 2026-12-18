import { defineField, defineType } from 'sanity'
import { TagIcon } from '@sanity/icons/Tag'

export const promotion = defineType({
  name: 'promotion',
  title: 'Promozione',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titolo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Marchio / ambito',
      description: 'Es. "Montagna · Sci e scarponi"',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sconto',
      title: 'Sconto',
      description: 'Es. "-35%"',
      type: 'string',
    }),
    defineField({
      name: 'validFrom',
      title: 'Valida dal',
      type: 'date',
    }),
    defineField({
      name: 'validTo',
      title: 'Valida fino al',
      type: 'date',
      validation: (rule) =>
        rule.custom((value, context) => {
          const from = context.document?.validFrom
          if (value && from && value < from) return 'La data di fine deve essere successiva a quella di inizio'
          return true
        }),
    }),
    defineField({
      name: 'descrizione',
      title: 'Descrizione',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'url',
      title: 'Link all’offerta',
      type: 'url',
    }),
    defineField({
      name: 'inEvidenza',
      title: 'In evidenza',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'categoria',
      title: 'Categoria',
      type: 'string',
      options: {
        list: ['Tutte', 'Montagna', 'Ciclismo', 'Tennis', 'Running', 'Urban'],
      },
      initialValue: 'Tutte',
    }),
    defineField({
      name: 'ordine',
      title: 'Ordine di visualizzazione',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'tono',
      title: 'Tono',
      type: 'string',
      options: {
        list: [
          { title: 'Scuro', value: 'scuro' },
          { title: 'Rosso', value: 'accento' },
          { title: 'Chiaro', value: 'chiaro' },
          { title: 'Bianco', value: 'bianco' },
        ],
        layout: 'radio',
      },
      initialValue: 'scuro',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'sconto' },
  },
})
