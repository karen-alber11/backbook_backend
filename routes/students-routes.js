const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const router = express.Router();

const DUMMY_STUDENTS = [
  {
    id: 1,
    name: 'Stu1',
    totalScore: 10,
    teacherId: 1,
  },
];

router.get('/:tid', (req, res, next) => {
  const teacherId = req.params.tid;
  const student = DUMMY_STUDENTS.find((s) => {
    return s.teacherId == teacherId;
  });
  res.json({ student }); // res.json({ place: place });
});

router.get('/', (req, res, next) => {
  const teacherId = req.params.tid;
  res.json({ DUMMY_STUDENTS }); // res.json({ place: place });
});

router.post('/addscore/:sid/:ascore', (req, res, next) => {
  const studentId = req.params.sid;
  const student = DUMMY_STUDENTS.find((s) => {
    return s.id === studentId;
  });
  student.totalScore = student.totalScore + ascore;
  res.json({ student }); // res.json({ place: place });
});
//exporting as one middleware
module.exports = router;
