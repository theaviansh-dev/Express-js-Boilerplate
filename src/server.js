import express from 'express'
import 'dotenv/config'
import { fileURLToPath } from 'url'
import helmet from 'helmet'
import cors from 'cors'
import bodyParser from 'body-parser'
import responseTime from 'response-time'
import morgan from 'morgan'
import timeout from 'connect-timeout'
import bruteForce from './config/bruteLimit.js'
import baseRoute from './route/baseRoute.js'
import dbConn from './config/dbConn.js'
import notFound from './config/NOTFOUND.js'
import { isLocalEnv, limit, timeoutController } from './config/config.js'
import RequestUUID from './config/RequestUUID.js'
import checkConectivity from './config/Isonline.js';
import GlobalResponce from './config/GlobalResponce.js';
import v1_middleware from './middleware/v1_middlewae.js'
import v1_route from './route/v1_route.js';
const { SERVER_PORT, CORS_ORIGIN } = process.env;
const app = express();

isLocalEnv && app.set('trust proxy', 1);
app.use(timeout(5000))
isLocalEnv && app.use(morgan('dev'))
app.use(checkConectivity)
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(helmet())
app.use(cors({ origin: CORS_ORIGIN }))
app.use(responseTime())
isLocalEnv && app.use(bruteForce.prevent);
app.use(limit)
app.use(RequestUUID)
app.use(dbConn)
app.use(baseRoute)
app.use('/v1', v1_middleware, v1_route);
app.use(notFound)
app.use(timeoutController)
app.use(GlobalResponce)

export default app;

(() => {
	if (process.argv[1] === fileURLToPath(import.meta.url)) {
		app.listen(SERVER_PORT, () => {
			console.log(`Port ${SERVER_PORT} is active!`)
		})
	}
})();