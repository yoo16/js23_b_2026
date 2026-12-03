import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}`);
});