import express from 'express';
import { example_route } from '../controller/v1_controller.js';
const v1_route = express.Router();

v1_route.get('/example-route', example_route);

export default v1_route;