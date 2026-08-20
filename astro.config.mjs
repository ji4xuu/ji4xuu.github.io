import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ji4xuu.github.io',
  integrations: [
    starlight({
      title: 'Ji4xuu Notes',
      description: 'Bilingual notes on applied cryptography, mathematics, engineering, and CTF.',
      customCss: ['./src/styles/starlight.css'],
      editLink: {
        baseUrl: 'https://github.com/ji4xuu/ji4xuu.github.io/edit/main/',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/ji4xuu',
        },
      ],
      sidebar: [
        {
          label: 'Indonesia',
          items: [{ autogenerate: { directory: 'notes/id' } }],
        },
        {
          label: 'English',
          items: [{ autogenerate: { directory: 'notes/en' } }],
        },
      ],
    }),
  ],
});
