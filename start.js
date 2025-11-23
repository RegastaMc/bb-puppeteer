const puppeteer = require('puppeteer')

;(async () => {
  const browser = await puppeteer.launch({ headless: false })

  const page = await browser.newPage()

  await page.goto('https://betika.com', {
    waitUntil: 'networkidle2',
  })

  console.log('Website loaded!')
})()
