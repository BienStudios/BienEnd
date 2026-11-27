//#region Imports

import amqp, {
    Channel,
    ChannelModel
} from 'amqplib';

import {
    env
} from './../config/env.js';

//#endregion



//#region Interfaces

export interface RabbitMessagePayload<T = any> {
    headers: Record<string, string | undefined>;
    body: T;
    timestamp: string;
    correlationID?: string;
}

//#endregion



//#region Main Class

class RabbitMQService {
    private connection: ChannelModel | null = null;
    private channel: Channel | null = null;
    private isConnected = false;

    public async connect() : Promise<void> {
        if (this.isConnected) return;

        try {
            const url = 'amqp://'
                + `${env.RABBITMQ_USER}`
                + `:${env.RABBITMQ_PASSWORD}`
                + `@${env.RABBITMQ_HOST}`
                + `:${env.RABBITMQ_PORT}`;

            this.connection = await amqp.connect(url);

            this.channel = await this.connection.createChannel();

            this.isConnected = true;

            console.log('Conectado exitosamente a RabbitMQ');
        } catch (error) {

            console.error('Error al conectar con RabbitMQ:', error);
            // TODO: fallback
        }
    }

    public async publishToQueue(
        queueName: string,
        payload: RabbitMessagePayload
    ) : Promise<boolean> {

        if (!this.channel) this.connect();

        try {

            if (!this.channel) throw new Error("RabbitMQ's channel not available.");

            await this.channel!.assertQueue(queueName, {
                durable: true
            });
            
            const messageBuffer = Buffer.from(JSON.stringify(payload));
            
            return this.channel!.sendToQueue(queueName, messageBuffer, {
                persistent: true,
                contentType: 'application/json',
                headers: payload.headers,
            });
        } catch (error) {
            console.error(`Error publicando en la cola ${queueName}:`, error);
            throw error;
        }
    }
}

//#endregion



//#region Export instance

export const rabbitMQService = new RabbitMQService();

//#endregion
