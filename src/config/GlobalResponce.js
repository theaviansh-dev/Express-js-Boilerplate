import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import { _send } from './config.js';

export default function GlobalResponce(err, _req, _res, next) {
    if (err.timeout) {
        _send(_res, false, ReasonPhrases.SERVICE_UNAVAILABLE, { reason: 'This Operation takes too much time to process!' }, StatusCodes.SERVICE_UNAVAILABLE);
    }
    _send(_res, false, err.message, err, StatusCodes.INTERNAL_SERVER_ERROR);
}