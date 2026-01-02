const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
const studentsRoutes = require('./routes/students');

app.use('/students', studentsRoutes);

app.get('/', (req, res) => {
    res.send('Student Management API is running');
});

app.listen(port, () => {
    console.log('✅ Server started successfully');
    console.log(`🌐 Running at http://localhost:${port}`);
});
