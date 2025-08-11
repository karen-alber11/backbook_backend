const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const router = express.Router();

const DUMMY_USERS = [
  {
    id: 1,
    name: 'Usr1',
    password: '010',
    isAdmin: true,
  },
];
router.post('/login', (req, res, next) => {
  const { username, password } = req.body;

  const identifiedUser = DUMMY_USERS.find((u) => u.name === username);
  if (!identifiedUser || identifiedUser.password !== password) {
    throw new HttpError(
      'Could not identify user, credentials seem to be wrong.',
      401
    );
  }

  res.json({ message: 'Logged in!', isAdmin: identifiedUser.isAdmin });
});

//exporting as one middleware
module.exports = router;
