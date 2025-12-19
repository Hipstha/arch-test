import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok"})
});

const PORT = Number(process.env.API_PORT) || 3000;
const HOST = process.env.API_HOST || 'localhost';

app.listen(PORT, () => {
  console.log(`API running on http://${HOST}:${PORT}`);
});