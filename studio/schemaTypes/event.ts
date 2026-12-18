import { defineField, defineType } from 'sanity'
import { CalendarIcon } from '@sanity/icons/Calendar'

export const event = defineType({
  name: 'event',
  title: 'Evento',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titolo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Etichetta',
      description: 'Es. "Evento con iscrizione" o "Circuito 2026"',
      type: 'string',
    }),
    defineField({
      name: 'dateStart',
      title: 'Data di inizio',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dateEnd',
      title: 'Data di fine',
      description: 'Facoltativa, per eventi che durano più giorni',
      type: 'date',
      validation: (rule) =>
        rule.custom((value, context) => {
          const start = context.document?.dateStart
          if (value && start && value < start) return 'La data di fine deve essere successiva a quella di inizio'
          return true
        }),
    }),
    defineField({
      name: 'orario',
      title: 'Orario',
      description: 'Es. "17:00 – 19:30"',
      type: 'string',
    }),
    defineField({
      name: 'luogo',
      title: 'Luogo',
      type: 'string',
    }),
    defineField({
      name: 'posti',
      title: 'Posti / disponibilità',
      description: 'Es. "Iscrizione online" o "Ingresso libero"',
      type: 'string',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Testo del pulsante',
      type: 'string',
      initialValue: 'Scopri di più',
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
    }),
    defineField({
      name: 'featured',
      title: 'In evidenza',
      description: 'Mostra l’evento nella sezione in evidenza della pagina Eventi',
      type: 'boolean',
      initialValue: false,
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
      description: 'Coordinata del tema grafico della card',
      type: 'string',
      options: {
        list: [
          { title: 'Scuro', value: 'scuro' },
          { title: 'Rosso', value: 'accento' },
          { title: 'Chiaro', value: 'chiaro' },
        ],
        layout: 'radio',
      },
      initialValue: 'scuro',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'dateStart' },
  },
})
