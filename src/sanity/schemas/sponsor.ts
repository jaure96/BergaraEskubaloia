import { defineField, defineType } from 'sanity'

export const sponsorSchema = defineType({
  name: 'sponsor',
  title: 'Babeslea / Patrocinador',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Izena / Nombre', validation: (Rule) => Rule.required() }),
    defineField({ name: 'logo', type: 'image', title: 'Logoa / Logo', options: { hotspot: true } }),
    defineField({ name: 'url', type: 'url', title: 'Webgunea / Web' }),
    defineField({
      name: 'tier',
      type: 'string',
      title: 'Maila / Nivel',
      options: { list: ['gold', 'silver', 'bronze'], layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'description_eu', type: 'text', title: 'Deskribapena (Euskara)', rows: 3 }),
    defineField({ name: 'description_es', type: 'text', title: 'Descripción (Castellano)', rows: 3 }),
    defineField({ name: 'order', type: 'number', title: 'Ordena / Orden', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'tier', media: 'logo' },
  },
})
