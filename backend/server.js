import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// endpoint to receive name and respond with greeting
app.post('/hello', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const message = `Hello ${name}, your backend server is running`;
  res.json({ message });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
