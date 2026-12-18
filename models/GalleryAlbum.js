const mongoose = require('mongoose');

const galleryAlbumSchema = new mongoose.Schema(
  {
    legacy_id: { type: Number },
    event_name: { type: String, required: true, trim: true },
    thumbnail_image_file: { type: String, required: true },
    event_date: { type: String, required: true }, // YYYY-MM-DD
    order_display: { type: Number, default: 0 },
    status: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryAlbum', galleryAlbumSchema);
