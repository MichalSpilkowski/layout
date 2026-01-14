const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'layouts/main');

app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.render('index', { title: 'Strona główna' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'O nas' });
});

app.get('/login', (req, res) => {
  res.render('login', {
    title: 'Logowanie',
    layout: 'layouts/auth'
  });
});

app.post('/login', (req, res) => {
  res.redirect('/');
});

app.listen(3000, () => {
  console.log('Serwer działa na http://localhost:3000');
});
