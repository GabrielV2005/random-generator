
var express = require('express');
var router = express.Router();

// Import data from data.json
var quotes = require('../data/data.json');

/* GET home page. */
router.get('/', function(req, res, next) {

  // Generate a random number
  var randomIndex = Math.floor(Math.random() * quotes.length);

  // Select a random quote
  var randomQuote = quotes[randomIndex];

  // Display the quote
  res.render('index', {
    title: 'Random Quote Generator',
    quote: randomQuote
  });

});

module.exports = router;

