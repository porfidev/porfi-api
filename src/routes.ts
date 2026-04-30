import {Hono} from "hono";
import pkg from '../package.json' with {type: 'json'};

export const routes = new Hono();

 routes.get('/', (c) => {
     return c.text(`porfi.dev api version ${pkg.version}`)
 });
