import express, {Application, Request, Response} from "express" ;
import carRoutes from './routes/cars';
import {logURL} from './middleware/log.middleware';
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import cors from 'Cors';
import { errorHandler } from "./middleware/errorhandle.middleware";
//import { authenticateKey } from "./middleware/auth.middleware";
//import {authenticateKey} from './middleware/auth.middleware';
import authRoutes from './routes/auth';
import cookierParser from 'cookie-parser';
import { env } from './config/env';





export const app: Application = express();


app.use(express.json());
app.use(cookierParser());
app.use(cors( {origin: `$http://localhost:${env.port}`,   
    credentials: true}))
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/cars', logURL, carRoutes);
app.use(errorHandler);
app.use(logURL);
app.use(
'/api-docs',
swaggerUi.serve,
swaggerUi.setup(swaggerSpec)
);
  


app.get("/ping", async (_req : Request, res: Response) => {
    res.json({
    message: "Hello from Kaelum's server" 
    });
});
app.get('/bananas', async (_req : Request, res: Response) => {
    res.json({
    message: "this is bananas",
    });
});
app.get('/Stormlight', async (_req : Request, res: Response) => {
    res.json({
    message: "Life Before Death, Strength Before Weakness, Journey Before Destination",
    });
});

