const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const PORT = 5000;
const UserSchema = require('./models/User');
const User = require('./models/User');

const app = express();
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://localhost:27017/todo');

app.post('/register', (req, res) => {
  UserSchema.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.get('/profile', (req, res) => {
  UserSchema.find({ name: 'chipuka' })
    .then((user) => res.json(user))
    .catch((err) => console.log(err))
})

app.post('/', (req, res) => {
  const { name, password } = req.body;
  UserSchema.findOne({ name: name })
    .then((user) => {
      if (user) {
        if (password == user.password) {
          res.json('sucsses');
        } else {
          res.json('Incorrect password')
        }
      } else {
        res.json('No record exist')
      }
    })
})

app.listen(PORT, () => console.log('server is running'))