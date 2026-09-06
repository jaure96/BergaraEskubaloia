import { defineField, defineType } from 'sanity'

export const matchFixtureSchema = defineType({
  name: 'matchFixture',
  title: 'Partida / Partido',
  type: 'document',
  fields: [
    defineField({ name: 'homeTeam', type: 'string', title: 'Etxeko Taldea / Equipo Local', validation: (Rule) => Rule.required() }),
    defineField({ name: 'awayTeam', type: 'string', title: 'Kanpoko Taldea / Equipo Visitante', validation: (Rule) => Rule.required() }),
    defineField({ name: 'date', type: 'date', title: 'Data / Fecha', validation: (Rule) => Rule.required() }),
    defineField({ name: 'time', type: 'string', title: 'Ordua / Hora (HH:MM)', validation: (Rule) => Rule.required() }),
    defineField({ name: 'venue', type: 'string', title: 'Lekua / Lugar', validation: (Rule) => Rule.required() }),
    defineField({ name: 'isHome', type: 'boolean', title: 'Etxean? / ¿En casa?', initialValue: true }),
    defineField({
      name: 'teamCategory',
      type: 'string',
      title: 'Taldea / Equipo',
      options: {
        list: [
          { title: 'Guztiak / Todos', value: 'all' },
          { title: 'Benjaminak', value: 'benjamines' },
          { title: 'Alebinak', value: 'alevines' },
          { title: 'Infantilak', value: 'infantiles' },
          { title: 'Kadeteak', value: 'cadetes' },
          { title: 'Juvenilak', value: 'juveniles' },
          { title: 'Senior', value: 'senior' },
        ],
      },
      initialValue: 'senior',
    }),
  ],
  preview: {
    select: { title: 'homeTeam', subtitle: 'date' },
  },
})
