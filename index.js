const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const path=require('path')

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// port
const PORT=process.env.PORT || 3000;


// routes

// chatbot ai
const chatRoutes=require('./routes/chatRoutes')
app.use('/api',chatRoutes)

// style fetch
const styleRoutes = require('./routes/styleRoutes'); // ✅ new
app.use('/api/styles', styleRoutes);

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Backend is running!' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});