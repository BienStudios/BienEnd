//#region Imports

import {
    Request,
    Response
} from 'express';

import {
    rabbitMQService,
    RabbitMessagePayload
} from './../services/rabbitmq.service.js';

//#endregion

//#region Main Class

export class OrderController {

    public static async createOrder(
        req : Request,
        res : Response
    ) : Promise<void> {

        try {
            const clientHeaders = {
                authorization: req.headers['authorization'],
                userAgent: req.headers['user-agent'],
                clientIP: req.ip,
            };

            const payload : RabbitMessagePayload = {
                headers: clientHeaders,
                body: req.body,
                timestamp: new Date().toISOString(),
                correlationID: req.headers['x-correlation-id'] as string || crypto.randomUUID(),
            };

            await rabbitMQService.publishToQueue(
                /* Queue name */      'orders-queue',
                /* RabbitMQPayload */ payload
            );

            res.status(202).json({
                success: true,
                message: 'Processing order in the background successfully!',
                correlationID: payload.correlationID,
            });
        } catch (error) {

            res.status(500).json({
                success: false,
                message: `Internal error while processing the request at the gateway: ${error}`,
            });
        }
    }
}
