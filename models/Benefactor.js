const mongoose = require('mongoose');

const benefactorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    parish: { type: String, default: '', trim: true },
    sponsoring_date: { type: String, required: true }, // YYYY-MM-DD
    sponsoring_time: {
      type: String,
      required: true,
      enum: ['BreakFast', 'Lunch', 'Tiffin', 'fullDay'],
    },
    preffered_date: { type: String, default: '' }, // YYYY-MM-DD or empty
    prayer_intention: { type: String, default: '' },
    address: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Benefactor', benefactorSchema);
