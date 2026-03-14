const express = require('express');
const cors = require('cors');
const DB = require('./db');
const app = express();

const bookRoute = require('./routes/bookRoutes');
const imageRoute = require('./routes/imageRoutes');
const userRoute = require('./routes/userRoutes');
const borrowRoute = require('./routes/borrowRoutes');

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

app.use(imageRoute);
app.use(bookRoute);
app.use(userRoute);
app.use(borrowRoute);

app.listen(5000, () => {
  console.log('App is running');
});
