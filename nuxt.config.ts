// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8080',
    },
  },

  //Declaracion del modulo de Vuetify
  modules: ['vuetify-nuxt-module', '@nuxtjs/tailwindcss'],

  vuetify:{
    //Opciones del modulo
    vuetifyOptions: {
      icons: {
        //Activar mdi
        defaultSet: 'mdi'
      },
    },
  },
})
