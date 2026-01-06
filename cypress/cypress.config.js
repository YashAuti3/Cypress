const { defineConfig } = require("cypress")
const downloadFile = require('cypress-downloadfile/lib/downloadFileTask')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        downloadFile
      })
    },
    baseUrl: 'https://trytestingthis.netlify.app'
  },
})
