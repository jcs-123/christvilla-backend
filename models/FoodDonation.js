const mongoose = require('mongoose');

const foodDonationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    food: {
      type: String,
      required: true,
      enum: ['BreakFast', 'Lunch', 'Tiffin', 'fullDay'],
    },
    phone: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FoodDonation', foodDonationSchema);
