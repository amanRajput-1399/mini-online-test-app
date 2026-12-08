require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

const sampleQuestions = [
  {
    questionText: 'Existing resource ko update karne ke liye kaunsa HTTP method use hota hai?',
    options: ['GET', 'PUT', 'DELETE', 'HEAD'],
    correctOptionIndex: 1,
  },
  {
    questionText: 'React mein JSX ka full form kya hai?',
    options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript XHR'],
    correctOptionIndex: 0,
  },
  {
    questionText: 'Naya Node.js project initialize karne ki command kaunsi hai?',
    options: ['node init', 'npm start', 'npm init', 'node create'],
    correctOptionIndex: 2,
  },
  {
    questionText: 'MongoDB mein data kis format mein store hota hai?',
    options: ['Tables aur Rows', 'BSON Documents', 'XML Trees', 'CSV Sheets'],
    correctOptionIndex: 1,
  },
  {
    questionText: 'API calls jaise side effects ke liye kaunsa React hook use hota hai?',
    options: ['useState', 'useContext', 'useEffect', 'useReducer'],
    correctOptionIndex: 2,
  },
  {
    questionText: 'Naya resource successfully create hone par kaunsa status code aata hai?',
    options: ['200', '201', '400', '404'],
    correctOptionIndex: 1,
  },
  {
    questionText: 'Express mein JSON body parse karne ke liye kaunsa middleware use hota hai?',
    options: ['express.json()', 'express.static()', 'express.urlencoded()', 'express.router()'],
    correctOptionIndex: 0,
  },
  {
    questionText: 'React mein Virtual DOM kya hota hai?',
    options: [
      'Database ki copy',
      'Real DOM ka lightweight in-memory representation',
      'Browser extension',
      'CSS engine',
    ],
    correctOptionIndex: 1,
  },
  {
    questionText: 'JavaScript mein kaunsa keyword variable ko reassign hone se rokta hai?',
    options: ['var', 'let', 'const', 'static'],
    correctOptionIndex: 2,
  },
  {
    questionText: 'CORS ka full form kya hai?',
    options: [
      'Cross-Origin Resource Sharing',
      'Create Object Request System',
      'Central Origin Routing Service',
      'Cross-Object Response Standard',
    ],
    correctOptionIndex: 0,
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);
    process.exit();
  })
  .catch((err) => console.error(err));