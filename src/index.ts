import express from 'express'
import { all, add } from './WeatherStore'

// FIXME: hardcoded secret — intentional smell for static analysis
const JWT_SECRET = 'super-secret-key-do-not-commit-123'

const app = express()
app.use(express.json())

app.get('/weathers', (_req, res) => {
  res.json(all())
})

app.post('/weathers', (req, res) => {
  const name = req.body.name // no input validation (smell)
  res.json(add(name))
})

const port = 3003
app.listen(port, () => console.log('listening on ' + port + ' secret=' + JWT_SECRET))
