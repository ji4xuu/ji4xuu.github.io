import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ji4xuu.github.io',
  integrations: [
    starlight({
      title: 'Ji4xuu Notes',
      description: 'Bilingual notes on cryptography, reverse engineering, binary exploitation, and their foundations.',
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
            { slug: 'notes/crypto/foundations' },
          ],
        },
        {
          label: 'Reverse Engineering',
          items: [{ slug: 'notes/reverse-engineering' }],
        },
        {
          label: 'Binary Exploitation',
          items: [{ slug: 'notes/binary-exploitation' }],
        },
        {
          label: 'Foundations',
          translations: { id: 'Fondasi' },
          items: [
            { slug: 'notes/foundations' },
            {
              label: 'Mathematics',
              translations: { id: 'Matematika' },
              items: [
                { slug: 'notes/foundations/math' },
                { slug: 'notes/foundations/math/abstract-algebra' },
                { slug: 'notes/foundations/math/linear-algebra' },
              ],
            },
            {
              label: 'Systems Programming',
              translations: { id: 'Pemrograman Sistem' },
              items: [
                { slug: 'notes/foundations/systems' },
                {
                  label: 'Assembly',
                  items: [
                    { slug: 'notes/foundations/systems/assembly' },
                    { slug: 'notes/foundations/systems/assembly/your-first-program' },
                    { slug: 'notes/foundations/systems/assembly/memory' },
                    { slug: 'notes/foundations/systems/assembly/the-stack' },
                    { slug: 'notes/foundations/systems/assembly/nibbling-on-numbers' },
                  ],
                },
                { slug: 'notes/foundations/systems/software-introspection' },
                {
                  label: 'C',
                  items: [
                    { slug: 'notes/foundations/systems/c' },
                    { slug: 'notes/foundations/systems/c/memory' },
                    { slug: 'notes/foundations/systems/c/pointers' },
                    { slug: 'notes/foundations/systems/c/integers' },
                    { slug: 'notes/foundations/systems/c/debugging-build' },
                    { slug: 'notes/foundations/systems/c/constant-time-basics' },
                  ],
                },
                { slug: 'notes/foundations/systems/cpp' },
                { slug: 'notes/foundations/systems/rust' },
              ],
            },
            {
              label: 'Mathematical Computing',
              translations: { id: 'Komputasi Matematis' },
              items: [
                { slug: 'notes/foundations/mathematical-computing' },
                { slug: 'notes/foundations/mathematical-computing/python' },
                { slug: 'notes/foundations/mathematical-computing/sagemath' },
              ],
            },
          ],
        },
        {
          label: 'CTF',
          items: [
            { slug: 'notes/ctf' },
            { slug: 'notes/ctf/crypto' },
            { slug: 'notes/ctf/reverse-engineering' },
            { slug: 'notes/ctf/binary-exploitation' },
          ],
        },
        {
          label: 'Projects',
          translations: { id: 'Proyek' },
          items: [{ slug: 'projects' }],
        },
        {
          label: 'Direction',
          translations: { id: 'Arah' },
          items: [
            { slug: 'direction' },
            { slug: 'direction/market-watch' },
          ],
        },
      ],
    }),
  ],
});
