//#region Imports

import express, {
    Application,
    Request,
    Response
} from 'express';

import cors from 'cors';

import helmet from 'helmet';

import orderRoutes from './routes/order.routes.js';

//#endregion



//#region App as Class

/**
 * @class App
 * 
 * Contains the instance of Express Application and the methods
 * and handlers recognized by the Gateway.
 * 
 * @author BienStudios Develops <brianmerfue98@gmail.com>
 */
class App {
    public app: Application;

    constructor() {
        this.app = express();
        this.configureMiddlewares();
        this.configureRoutes();
    }

    private configureMiddlewares(): void {
        this.app.use(helmet());
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.urlencoded({
            extended: true
        }));
    }

    private configureRoutes(): void {
        this.app.get('/ping', (_req: Request, res: Response) => {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.status(200).send('PONG');
        });

        this.app.use('/api/v1', orderRoutes);
    }
}

//#endregion



//#region Export instance

export default new App().app;

//#endregion
