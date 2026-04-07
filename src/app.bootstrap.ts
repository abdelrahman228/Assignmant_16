import type { Express, Request, Response, NextFunction } from 'express';
import express from 'express';
import { authRouter } from './modules';
import cors from 'cors';
import { globalErrorHandler } from './middleware';
import { PORT } from './config/config';
import connectDB from './DB/connection.db';

export const bootstrap = async ():Promise<void> => {
    const app: Express = express();
// global middlewares
    app.use(cors(), express.json());
//base routing
    app.get('/', (req: Request, res: Response, next: NextFunction) => {
        res.send('Hello World!');
    });
    // app-routing
    app.use('/auth', authRouter)
//invalid route handling
    app.use('/*dummy', (req: Request, res: Response, next: NextFunction) => {
        res.status(404).json({ message: "Not Found" });
    });
    //application error
    app.use(globalErrorHandler);
    
    //DB 
    await connectDB()

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT} 🚀`);
    });
    console.log("Application bootstrapp successfully👌");
    
}