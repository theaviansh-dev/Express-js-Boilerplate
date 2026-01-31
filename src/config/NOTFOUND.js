import { _send } from './config.js';

export default function notFound(_req, _res, next) {
    _send(_res, false, 'Not Found', "Route dose't exist", 404);
}