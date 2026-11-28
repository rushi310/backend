
import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        message: isConnected
            ? 'API and database are healthy'
            : 'Database connection unavailable',
        data: {
            server: 'running',
            database: isConnected ? 'connected' : 'disconnected',
            timestamp: new Date()
        }
    });
});

export default router;
