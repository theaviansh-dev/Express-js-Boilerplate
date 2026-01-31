import {_send} from '../config/config.js'

export async function example_route(_req, _res, next){
    _send(_res, true, 'V1 Route')
}