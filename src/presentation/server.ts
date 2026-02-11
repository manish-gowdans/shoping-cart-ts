import express, { Application } from "express";
import cors from 'cors';
import './container';
import { AuthController } from './controllers/auth.controller';

const app: Application = express();

// Middlewares

app.use(express.json());
app.use(cors());

//Controllers
const authController = new AuthController();

// API Routes
app.get('/health', (req, res) =>
{
    res.status(200).json(
        {
            status: 'System is live'
        }
    )
})

app.post('/auth/register', authController.register);


export {app};