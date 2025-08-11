const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const router = express.Router();

const DUMMY_ACTIVITIES = [
  {
    id: 1,
    name: 'Act1',
    score: 10,
  },
];

router.get('/', (req, res, next) => {
  res.json({ DUMMY_ACTIVITIES }); // res.json({ place: place });
});

//exporting as one middleware
module.exports = router;
