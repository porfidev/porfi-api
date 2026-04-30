import {serve} from '@hono/node-server'
import {Hono} from 'hono'
import {routes} from "./routes.js";
import 'dotenv/config';
import {emailRoutes} from "./routes/email.routes.js";

const port = Number(process.env.PORT ?? 3000);
const app = new Hono()

app.route('/', routes);
app.route('/email', emailRoutes);

serve({
  fetch: app.fetch,
  port: port
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
