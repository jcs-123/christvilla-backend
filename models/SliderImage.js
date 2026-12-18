const mongoose = require('mongoose');

const sliderImageSchema = new mongoose.Schema(
  {
    image_name: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    order_display: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SliderImage', sliderImageSchema);
