import 'dotenv/config'
// import bcrypt from "bcryptjs"
import { isLocalEnv } from './config.js'
import logger from './Logger.js';
const { SERVICE_URL, LAST_MODIFIED } = process.env;

export default async function RequestUUID(_req, _res, next) {
    const q = SERVICE_URL ? SERVICE_URL : `${_req.protocol}://${_req.get('host')}`;
    const r = crypto.randomUUID();
    logger(_req, 'Request', 'Request-ID', { request_id: r });
    _res.setHeader('Trust-Proxy', `${isLocalEnv};`);
    _res.setHeader('Expires', `Thu, 01 Dec 1994 16:00:00 GMT;`);
    _res.setHeader('location', q);
    _res.setHeader('Request-UUID', r);
    // const t = await bcrypt.genSalt(5);
    // const r = await bcrypt.hash(crypto.randomUUID(), t);
    _res.setHeader('Access-Control-Allow-Methods', `GET, POST, PUT, PATCH, DELETE, OPTIONS;`);
    // _res.setHeader('Tag-Details', `nounce '${t}'; encrypt '${r}';`);
    _res.setHeader('last-modified', `${LAST_MODIFIED};`);
    next();
}