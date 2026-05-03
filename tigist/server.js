const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serve HTML files

// Routes
app.use('/api/students', require('./routes/students'));
app.use('/api/results', require('./routes/results'));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
