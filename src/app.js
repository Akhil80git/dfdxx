import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();

// Global Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes Placeholder
app.get('/', (req, res) => {
  res.json({ message: "Visit API is running..." });
});

// Export app for server.js and testing
export default app;