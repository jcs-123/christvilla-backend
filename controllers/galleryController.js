const GalleryAlbum = require('../models/GalleryAlbum');
const GalleryPhoto = require('../models/GalleryPhoto');

exports.getAlbums = async (req, res, next) => {
  try {
    const albums = await GalleryAlbum.find().sort({ order_display: 1, createdAt: -1 }).lean();
    const counts = await GalleryPhoto.aggregate([
      { $group: { _id: '$album', count: { $sum: 1 } } },
    ]);
    const countMap = {};
    counts.forEach((c) => {
      countMap[String(c._id)] = c.count;
    });
    const enriched = albums.map((a) => ({
      ...a,
      photoCount: countMap[String(a._id)] || 0,
    }));
    res.json(enriched);
  } catch (e) {
    next(e);
  }
};

exports.createAlbum = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Thumbnail image is required' });
    }
    const album = await GalleryAlbum.create({
      event_name: req.body.event_name || req.body.eventname,
      event_date: req.body.event_date || req.body.eventdate,
      order_display: Number(req.body.order_display || req.body.order || 0),
      thumbnail_image_file: req.file.filename,
    });
    res.status(201).json(album);
  } catch (e) {
    next(e);
  }
};

exports.updateAlbum = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findById(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album not found' });

    const newOrder = Number(
      req.body.order_display ?? req.body.order ?? album.order_display
    );
    album.event_name = req.body.event_name ?? req.body.eventname ?? album.event_name;
    album.event_date = req.body.event_date ?? req.body.eventdate ?? album.event_date;
    album.order_display = newOrder;
    if (req.file) {
      album.thumbnail_image_file = req.file.filename;
    }
    await album.save();

    await GalleryPhoto.updateMany(
      { album: album._id },
      { $set: { gallery_order: newOrder } }
    );

    res.json(album);
  } catch (e) {
    next(e);
  }
};

exports.deleteAlbum = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findByIdAndDelete(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album not found' });
    await GalleryPhoto.deleteMany({ album: req.params.id });
    res.json({ message: 'Album and associated gallery photos deleted successfully' });
  } catch (e) {
    next(e);
  }
};

exports.getAlbumPhotos = async (req, res, next) => {
  try {
    const photos = await GalleryPhoto.find({ album: req.params.id }).sort({
      createdAt: -1,
    });
    res.json(photos);
  } catch (e) {
    next(e);
  }
};

exports.uploadAlbumPhotos = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findById(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album not found' });
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please select at least one image' });
    }

    const docs = req.files.map((f) => ({
      album: album._id,
      gallery_order: album.order_display,
      event_images: f.filename,
    }));

    const inserted = await GalleryPhoto.insertMany(docs);
    res.status(201).json(inserted);
  } catch (e) {
    next(e);
  }
};

exports.deleteGalleryPhoto = async (req, res, next) => {
  try {
    await GalleryPhoto.findByIdAndDelete(req.params.photoId);
    res.json({ message: 'Photo deleted from gallery' });
  } catch (e) {
    next(e);
  }
};
