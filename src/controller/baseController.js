import mongoose from "mongoose"
import { _send } from "../config/config.js"

export async function root(_req, _res) {
    await mongoose.connection.db.listCollections().toArray().then((r) => {
        _send(_res, true, 'List Data', r)
    }).catch((err) => {
        _send(_res, false, 'Error', err, 500)
    })
}

export async function temp(_req, _res, next) {
    next({message:''});
}