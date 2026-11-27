import app from './app.js';
import { env } from './config/env.js';

const PORT = env.PORT;

app.listen(PORT, () => {
    console.log(`API Gateway corriendo en el puerto ${PORT} [Environment: ${env.NODE_ENV}]`);
});
