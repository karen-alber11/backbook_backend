//libraries imports
const express = require('express');
const bodyParser = require('body-parser');
//my code imports
const activitiesRoutes = require('./routes/activities-routes');
const studentsRoutes = require('./routes/students-routes');
const usersRoutes = require('./routes/users-routes');

const app = express();

app.use('/api/activities', activitiesRoutes); // has to start by /api/places and complete /api/places/....
app.use('/api/students', studentsRoutes);
app.use('/api/users', usersRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
