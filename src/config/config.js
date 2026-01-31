import 'dotenv/config';
import routeCache from 'route-cache';
import rateLimit from 'express-rate-limit';
export const isLocalEnv = process.env.ISLOCALENV === 'true' ? true : false;
export const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 50, standardHeaders: 'draft-8', legacyHeaders: true, ipv6Subnet: 56 });
export const _send = (_res, status, message = 'No Message', details = null, code = 200) => {
    _res.status(code).json({ status, message, details });
}
export const timeoutController = (_req, _res, next) => {
    if (!_req.timedout) next();
}
export const rCH = (sec = false) => {
    return function (_req, _res, next) {
        if (sec) {
            routeCache.cacheSeconds(sec);
            _res.setHeader('Cache-Control', `public, max-age=${sec}sec;`);
            _res.setHeader('X-Route-Cache-enabled', true);
            _res.setHeader('X-Route-Cached-duration', `${sec}000ms;`);
            next();
        } else {
            _res.setHeader('X-Route-Cache-enabled', false);
            next();
        }
    }
}