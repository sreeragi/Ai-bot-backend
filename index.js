const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());


// port
const PORT=process.env.PORT || 5000;

// routes
const chatRoutes=require('./routes/chatRoutes')
app.use('/api',chatRoutes)

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Backend is running!' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});