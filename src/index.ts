import { serve } from '@hono/node-server'
import { cors } from 'hono/cors'
import { Hono } from 'hono'
import { routes } from './routes.js'
import 'dotenv/config'
import { contactEmailRoutes } from './modules/contact-email/index.js'

const port = Number(process.env.PORT ?? 3000)
const corsOrigin = String(process.env.CORS_ORIGIN ?? 'http://localhost:4321/')
const app = new Hono()

app.use('*', cors())
app.use(
  '/email/*',
  cors({
    origin: '*',
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
)

app.route('/', routes)
app.route('/email', contactEmailRoutes)

serve(
  {
    fetch: app.fetch,
    port: port,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)
