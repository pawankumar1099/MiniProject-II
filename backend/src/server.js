import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import router from '../routes/auth.routes.js';
import userRoutes from '../routes/user.route.js';
import chatRoutes from '../routes/chat.route.js';
import {connectDB} from '../lib/db.js';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, '../.env')
});

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // exact frontend origin, no trailing slash
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

app.use('/api/auth', router);
app.use('/api/users', userRoutes);
app.use('/api/chat',chatRoutes)

await connectDB();

app.listen(process.env.PORT, () => {
  console.log('Server is running on port ' + process.env.PORT);
});
