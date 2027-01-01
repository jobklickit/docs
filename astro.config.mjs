// The help pages at jobklick.it/docs (Starlight). Caddy serves dist/ there; the rest of the site is jobdata.
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi'

export default defineConfig({
  site: 'https://jobklick.it',
  base: '/docs',
  integrations: [
    starlight({
      title: 'jobklick.it', // docs.css adds "Hilfe" after the logo
      head: [{ tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.bunny.net/css?family=archivo:700,800|bricolage-grotesque:800|instrument-sans:400,500,600,700&display=swap' } }],
      favicon: '/favicon.png',
      social: [
        { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/jobklick.it/' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/jobklickit' },
      ],
      locales: { root: { label: 'Deutsch', lang: 'de' } },
      customCss: ['./src/styles/docs.css'],
      plugins: [
        // openapi.json is a copy of the app's: curl https://app.jobklick.it/openapi.json > openapi.json
        starlightOpenAPI([{ base: 'api', schema: './openapi.json', sidebar: { label: 'API-Referenz' } }]),
      ],
      sidebar: [
        {
          label: 'Bewerbungen', // the app, app.jobklick.it
          items: [
            { label: 'Erste Schritte', link: '/' },
            { label: 'Browser-Erweiterung', link: '/erweiterung/' },
            { label: 'KI-Assistenten verbinden', link: '/ki-assistenten/' },
            { label: 'API', link: '/api-zugang/' },
            ...openAPISidebarGroups,
          ],
        },
        {
          label: 'Jobsuche', // jobdata, jobklick.it
          items: [{ label: 'Offene Jobsuche', link: '/jobsuche/' }],
        },
      ],
    }),
  ],
})
