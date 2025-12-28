    const express = require('express')

    const app = express()
    
    const port = 4000

    app.get('/', (req, res) => {
      res.send('Hello World!')
    })

    app.get('/status', (req, res) => {
      res.json({ status: 'OK' })
    })


    app.get('/login', (req, res) => {
        res.send('<h1>Please login at google.com</h1>')
    })

    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`)
    })
