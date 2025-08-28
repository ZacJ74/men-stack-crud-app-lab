
// server.js
const Quote = require('./models/quote.js');

require('dotenv').config();

const express = require('express');

const mongoose = require('mongoose');

const methodOverride = require('method-override');

const app = express();

const PORT = process.env.PORT || 3000;



// --- Middleware ---
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set('view engine', 'ejs');
app.use(express.static('public'));



// --- Database Connection ---
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));



//--------------------------- Routes ------------------------



// Home route
app.get('/', (req, res) => {
  res.redirect('/quotes');
});



// Index route 
app.get('/quotes', async (req, res) => {
  const quotes = await Quote.find({});
  res.render('index', { quotes });
});



// New route 
app.get('/quotes/new', (req, res) => {
  res.render('new');
});



// Show route 
app.get('/quotes/:id', async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) {
      return res.status(404).send('Quote not found');
    }
    res.render('show', { quote });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error finding quote');
  }
});



// Create route 
app.post('/quotes', async (req, res) => {
  try {
    const newQuote = await Quote.create(req.body);
    res.redirect('/quotes/' + newQuote._id);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating quote');
  }
});



// Edit route-------------- 
app.get('/quotes/:id/edit', async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) {
      return res.status(404).send('Quote not found');
    }
    res.render('edit', { quote });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error finding quote for edit');
  }
});


// Update route------------
app.put('/quotes/:id', async (req, res) => {
  try {
    await Quote.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/quotes/' + req.params.id);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error updating quote');
  }
});


// Delete Route-----------------
app.delete('/quotes/:id', async (req, res) => {
  try {
    await Quote.findByIdAndDelete(req.params.id);
    res.redirect('/quotes');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting quote');
  }
});





// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});














