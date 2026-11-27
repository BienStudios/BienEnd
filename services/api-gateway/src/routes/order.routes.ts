//#region Imports

import {
    Router
} from 'express';

import {
    OrderController
} from './../controllers/order.controller.js';

const router = Router();

router.post('/orders', OrderController.createOrder);

export default router;
