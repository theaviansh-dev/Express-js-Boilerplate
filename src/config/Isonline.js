import isOnline from "is-online";
import { _send } from "./config.js";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

export default async function checkConectivity(_req, _res, next) {
    if (! await isOnline()) {
        _send(_res, false, ReasonPhrases.SERVICE_UNAVAILABLE, { reason: 'No Intenet Connectivity!' }, StatusCodes.SERVICE_UNAVAILABLE)
    } else {
        next()
    }
}