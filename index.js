import 'dotenv/config';
import express from 'express';
import Redis from 'ioredis';

const app = express();
const PORT = process.env.PORT || 3000;
const redis = new Redis(6379, 'redis');

app.get('/', async (req, res) => {
  let total = await redis.get('total');

  total = Number(total) + 1;

  await redis.set('total', total);

  res.send(`Esta pagina ja foi atualizada ${total} vezes`);
});

app.listen(PORT, () => {
  console.log(`Server is running on  http://localhost:${PORT}`);
});
