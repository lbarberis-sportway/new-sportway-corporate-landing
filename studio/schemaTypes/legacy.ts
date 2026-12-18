// Tipi già presenti nello schema legacy del progetto: mantenuti invariati
// per non rendere orfani i documenti esistenti.
import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentIcon } from '@sanity/icons/Document'
import { TagIcon } from '@sanity/icons/Tag'

export const brand = defineType({
  name: 'brand',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({ name: 'name', title: 'Brand Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'logo', type: 'image' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
})

export const heroSlide = defineType({
  name: 'heroSlide',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Label / Eyebrow',
      description: 'Es. "OUTDOOR. BEYOND THE ORDINARY."',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      type: 'string',
      initialValue: 'La tua passione.\nSenza limiti.',
    }),
    defineField({
      name: 'copy',
      title: 'Copy text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Slide Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'ctaText', title: 'CTA Button Text', type: 'string', initialValue: 'Trova la tua prossima sfida' }),
    defineField({ name: 'ctaUrl', title: 'CTA Link URL', type: 'string', initialValue: 'https://shop.sportway.it/' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
})

export const siteSettings = defineType({
  name: 'siteSettings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({ name: 'title', title: 'Site Title', type: 'string', initialValue: 'Sportway — La tua passione. Senza limiti.' }),
    defineField({
      name: 'description',
      title: 'Site Description',
      type: 'text',
      rows: 2,
      initialValue:
        'Vivi lo sport con Sportway. Abbigliamento tecnico, outdoor, tennis e lifestyle nei megastore di Gravellona Toce, Novara e Doccio.',
    }),
    defineField({
      name: 'shopUrl',
      title: 'Shop Online URL',
      type: 'url',
      initialValue: 'https://shop.sportway.it/',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'brandNames',
      title: 'Featured Brands (for marquee ticker)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({ name: 'footerLegal', title: 'Footer Legal Text', type: 'string', initialValue: 'Sportway S.r.l. · P.IVA 12729040159' }),
  ],
})

export const sport = defineType({
  name: 'sport',
  title: 'Sport Category',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'subtitle', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'linkUrl', title: 'Link URL', type: 'string', initialValue: 'https://shop.sportway.it/' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
})

export const store = defineType({
  name: 'store',
  title: 'Punto Vendita (Store)',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'name', title: 'Store Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'type',
      title: 'Store Type',
      type: 'string',
      options: {
        list: [
          { title: 'Megastore', value: 'Megastore' },
          { title: 'Lifestyle', value: 'Lifestyle' },
          { title: 'Kids', value: 'Kids' },
          { title: 'Outlet', value: 'Outlet' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' } }),
    defineField({ name: 'urlIdentifier', title: 'URL Identifier / Slug on Sportway site', type: 'string' }),
    defineField({ name: 'address', title: 'Address / Location', type: 'string' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
})
