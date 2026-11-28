
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import healthRoutes from './routes/health.routes';
import todoRoutes from './routes/todo.routes';

const app: Application = express();

// 1. Security middleware
app.use(helmet());

// 2. CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:4200'
  })
);

// 3. Request logging
app.use(morgan('dev'));

// 4. Parse JSON request bodies
app.use(express.json());

// 5. Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

app.use('/api/health', healthRoutes);
app.use('/api/todos', todoRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Todo Management API is running'
  });
});

export default app;
