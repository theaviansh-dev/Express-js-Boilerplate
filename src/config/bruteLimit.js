import ExpressBrute from 'express-brute';
import { _send } from './config.js';
const store = new ExpressBrute.MemoryStore();

const bruteForce = new ExpressBrute(store, {
    freeRetries: 5, minWait: 1500, maxWait: 60000, lifetime: 60 * 60,
    failCallback: function (req, res, next, options) {
        _send(res, false, 'Too Many Requests, Please try sometime later!', undefined, 429);
    }
});

export default bruteForce;