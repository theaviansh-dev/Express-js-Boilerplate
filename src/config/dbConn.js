import 'dotenv/config'
import mongoose from "mongoose"
import { _send } from './config.js'
const { MONGODB_URL } = process.env;

export default async function dbConn(_req, _res, next) {
    if (mongoose.connection.readyState === 1) {
        next()
    } else {
        await mongoose.connect(MONGODB_URL).then(() => {
            next()
        }).catch((err) => {
            _send(_res, false, 'Error while connecting with Mongodb', err, 500);
        })
    }
}