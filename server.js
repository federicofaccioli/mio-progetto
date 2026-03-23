require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.json())
app.use(express.static('.'))

app.post('/chiedi', async (req, res) => {
  const messaggio = req.body.messaggio

  const risposta = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      messages: [{ role: 'user', content: messaggio }]
    })
  })

  const dati = await risposta.json()
  res.json({ risposta: dati.content[0].text })
})

app.post('/webhook', (req, res) => {
  const dati = req.body
  console.log('Webhook ricevuto:', dati)

  // qui puoi fare quello che vuoi con i dati
  // mandarli a Notion, a Slack, salvarli, passarli a Claude...

  res.json({ ok: true })
})

app.listen(3000, () => console.log('Server attivo su http://localhost:3000'))