const mongoose = require('mongoose');

const galleryPhotoSchema = new mongoose.Schema(
  {
    album: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'GalleryAlbum',
      required: true,
    },
    gallery_order: { type: Number, default: 0 },
    event_images: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryPhoto', galleryPhotoSchema);
