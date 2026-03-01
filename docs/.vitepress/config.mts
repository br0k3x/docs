import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "br0kE's Docs",
  description: "",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Docs', link: '/docs/' }
    ],

    sidebar: [
      {
        text: 'cobalt',
        items: [
          {
            text: 'getting started',
            items: [
              { text: 'installing cobalt', link: '/docs/cobalt/getting-started/installing' },
            ]
          },
          {
            text: 'protecting your instance',
            items: [
              { text: 'adding turnstile', link: '/docs/cobalt/protect/turnstile' },
              { text: 'adding api keys', link: '/docs/cobalt/protect/api-keys' }
            ]
          },
          {
            text: 'configuring your instance',
            items: [
              { text: 'setting up cookies', link: '/docs/cobalt/configuration/cookies' },
              { text: 'setting up warp (wgcf)', link: '/docs/cobalt/configuration/wgcf' }
            ]
          }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/br0k3x/docs' }
    ]
  }
})
