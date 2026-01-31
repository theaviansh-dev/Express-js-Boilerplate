import express from 'express'
import routeCache from 'route-cache'
import { root, temp } from "../controller/baseController.js"
import { rCH } from '../config/config.js'
const baseRoute = express.Router();

baseRoute.get('/', rCH(25), routeCache.cacheSeconds(25), root);
baseRoute.post('/temp', temp);

export default baseRoute;