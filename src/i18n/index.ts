import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import euCommon from './locales/eu/common.json'
import euHome from './locales/eu/home.json'
import euClub from './locales/eu/club.json'
import euTeams from './locales/eu/teams.json'
import euRegistration from './locales/eu/registration.json'
import euRegulations from './locales/eu/regulations.json'
import euProtocols from './locales/eu/protocols.json'
import euSponsors from './locales/eu/sponsors.json'
import euContact from './locales/eu/contact.json'
import euLegal from './locales/eu/legal.json'
import euNews from './locales/eu/news.json'
import euMatches from './locales/eu/matches.json'
import euGallery from './locales/eu/gallery.json'
import euSuggestions from './locales/eu/suggestions.json'

import esCommon from './locales/es/common.json'
import esHome from './locales/es/home.json'
import esClub from './locales/es/club.json'
import esTeams from './locales/es/teams.json'
import esRegistration from './locales/es/registration.json'
import esRegulations from './locales/es/regulations.json'
import esProtocols from './locales/es/protocols.json'
import esSponsors from './locales/es/sponsors.json'
import esContact from './locales/es/contact.json'
import esLegal from './locales/es/legal.json'
import esNews from './locales/es/news.json'
import esMatches from './locales/es/matches.json'
import esGallery from './locales/es/gallery.json'
import esSuggestions from './locales/es/suggestions.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      eu: {
        common: euCommon,
        home: euHome,
        club: euClub,
        teams: euTeams,
        registration: euRegistration,
        regulations: euRegulations,
        protocols: euProtocols,
        sponsors: euSponsors,
        contact: euContact,
        legal: euLegal,
        news: euNews,
        matches: euMatches,
        gallery: euGallery,
        suggestions: euSuggestions,
      },
      es: {
        common: esCommon,
        home: esHome,
        club: esClub,
        teams: esTeams,
        registration: esRegistration,
        regulations: esRegulations,
        protocols: esProtocols,
        sponsors: esSponsors,
        contact: esContact,
        legal: esLegal,
        news: esNews,
        matches: esMatches,
        gallery: esGallery,
        suggestions: esSuggestions,
      },
    },
    fallbackLng: 'eu',
    defaultNS: 'common',
    supportedLngs: ['eu', 'es'],
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'bergara_lang',
    },
    interpolation: { escapeValue: false },
  })

export default i18n
