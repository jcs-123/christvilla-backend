const mongoose = require('mongoose');

const newsEventSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    date: { type: String, required: true }, // YYYY-MM-DD
    order_display: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NewsEvent', newsEventSchema);
