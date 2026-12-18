const mongoose = require('mongoose');

const bibleWordSchema = new mongoose.Schema(
  {
    quote: { type: String, required: true, trim: true },
    verses: { type: String, required: true, trim: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    order_display: { type: Number, default: 1 },
    image: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BibleWord', bibleWordSchema);
