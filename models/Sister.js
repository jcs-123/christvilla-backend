const mongoose = require('mongoose');

const sisterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, default: '', trim: true },
    from_date: { type: String, default: '' },
    to_date: { type: String, default: '' },
    image: { type: String, default: '' },
    order_display: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sister', sisterSchema);
