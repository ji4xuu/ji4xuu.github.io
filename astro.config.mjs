import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ji4xuu.github.io',
  integrations: [
    starlight({
      title: 'Ji4xuu Notes',
      description: 'Bilingual notes on applied cryptography, mathematics, engineering, and CTF.',
      defaultLocale: 'id',
      locales: {
        id: {
          label: 'Indonesia',
          lang: 'id',
        },
        en: {
          label: 'English',
        },
      },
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
          label: 'Notes',
          translations: { id: 'Catatan' },
          items: [{ slug: 'notes' }],
        },
        {
          label: 'Cryptography',
          translations: { id: 'Kriptografi' },
          items: [
            { slug: 'notes/crypto' },
            { slug: 'notes/crypto/roadmap' },
            { slug: 'notes/crypto/foundations' },
          ],
        },
        {
          label: 'Mathematics',
          translations: { id: 'Matematika' },
          items: [
            { slug: 'notes/math' },
            { slug: 'notes/math/abstract-algebra' },
            { slug: 'notes/math/linear-algebra' },
          ],
        },
        {
          label: 'Engineering',
          items: [
            { slug: 'notes/engineering' },
            {
              label: 'Systems Programming',
              translations: { id: 'Pemrograman Sistem' },
              items: [
                { slug: 'notes/engineering/systems' },
                {
                  label: 'C',
                  items: [
                    { slug: 'notes/engineering/systems/c' },
                    { slug: 'notes/engineering/systems/c/memory' },
                    { slug: 'notes/engineering/systems/c/pointers' },
                    { slug: 'notes/engineering/systems/c/integers' },
                    { slug: 'notes/engineering/systems/c/debugging-build' },
                    { slug: 'notes/engineering/systems/c/constant-time-basics' },
                  ],
                },
                { slug: 'notes/engineering/systems/cpp' },
                { slug: 'notes/engineering/systems/rust' },
              ],
            },
            {
              label: 'Mathematical Computing',
              translations: { id: 'Komputasi Matematis' },
              items: [
                { slug: 'notes/engineering/mathematical-computing' },
                { slug: 'notes/engineering/mathematical-computing/sagemath' },
              ],
            },
            { slug: 'notes/engineering/reverse-engineering' },
            { slug: 'notes/engineering/binary-exploitation' },
          ],
        },
        {
          label: 'CTF Journey',
          translations: { id: 'Journey CTF' },
          items: [
            { slug: 'notes/ctf' },
            { slug: 'notes/ctf/crypto-writeups' },
            { slug: 'notes/ctf/12-month-plan' },
          ],
        },
        {
          label: 'Market Watch',
          translations: { id: 'Pantauan Industri' },
          items: [{ slug: 'notes/market-watch' }],
        },
      ],
    }),
  ],
});
