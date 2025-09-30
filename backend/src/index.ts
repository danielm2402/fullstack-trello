import dotenv from 'dotenv';
dotenv.config();

console.log('JWT Secret leído por la App:', process.env.JWT_SECRET);

import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import incidenceRoutes from './infrastructure/routes/incidence.routes'
import userRoutes from './infrastructure/routes/user.routes';
import { errorHandler } from './infrastructure/middleware/error-handler.middleware';
import { connectDB } from './infrastructure/database/mongodb'

const app: Application = express();
const PORT = process.env.PORT || 3001;


connectDB();

app.use(cors());

app.use(express.json());


app.use('/api/incidences', incidenceRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send('Trello API is running!');
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});