const mongoose = require('mongoose');

const administrationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, default: '', trim: true },
    image: { type: String, default: '' },
    order_display: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Administration', administrationSchema);
