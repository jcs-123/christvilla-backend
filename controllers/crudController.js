const SliderImage = require('../models/SliderImage');
const NewsEvent = require('../models/NewsEvent');
const BibleWord = require('../models/BibleWord');
const FoodDonation = require('../models/FoodDonation');
const BoardDirector = require('../models/BoardDirector');
const FormerDirector = require('../models/FormerDirector');
const TrustMember = require('../models/TrustMember');
const Administration = require('../models/Administration');
const Sister = require('../models/Sister');
const CaretakerStaff = require('../models/CaretakerStaff');
const GalleryAlbum = require('../models/GalleryAlbum');
const Benefactor = require('../models/Benefactor');
const Inmate = require('../models/Inmate');
const Message = require('../models/Message');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      sliders,
      albums,
      news,
      bible,
      foodDonations,
      boardDirectors,
      formerDirectors,
      trustMembers,
      sisters,
      caretakers,
      benefactors,
      inmates,
      unreadMessages,
      totalMessages,
    ] = await Promise.all([
      SliderImage.countDocuments(),
      GalleryAlbum.countDocuments(),
      NewsEvent.countDocuments(),
      BibleWord.countDocuments(),
      FoodDonation.countDocuments(),
      BoardDirector.countDocuments(),
      FormerDirector.countDocuments(),
      TrustMember.countDocuments(),
      Sister.countDocuments(),
      CaretakerStaff.countDocuments(),
      Benefactor.countDocuments(),
      Inmate.countDocuments(),
      Message.countDocuments({ status: 0 }),
      Message.countDocuments(),
    ]);

    res.json({
      sliders,
      albums,
      news,
      bible,
      foodDonations,
      boardDirectors,
      formerDirectors,
      trustMembers,
      sisters,
      caretakers,
      benefactors,
      inmates,
      unreadMessages,
      totalMessages,
    });
  } catch (error) {
    next(error);
  }
};

// --- SLIDER IMAGES ---
exports.getSliders = async (req, res, next) => {
  try {
    const list = await SliderImage.find().sort({ order_display: 1, createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.createSlider = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Slider image file is required' });
    }
    const item = await SliderImage.create({
      image_name: req.body.image_name || req.body.name,
      order_display: Number(req.body.order_display || req.body.order || 1),
      image: req.file.filename,
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateSlider = async (req, res, next) => {
  try {
    const existing = await SliderImage.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Slider not found' });

    existing.image_name = req.body.image_name ?? req.body.name ?? existing.image_name;
    existing.order_display = Number(
      req.body.order_display ?? req.body.order ?? existing.order_display
    );
    if (req.file) existing.image = req.file.filename;
    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteSlider = async (req, res, next) => {
  try {
    await SliderImage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Slider deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- NEWS & EVENTS ---
exports.getNews = async (req, res, next) => {
  try {
    const list = await NewsEvent.find().sort({ order_display: 1, createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.createNews = async (req, res, next) => {
  try {
    const item = await NewsEvent.create({
      heading: req.body.heading,
      description: req.body.description,
      date: req.body.date || new Date().toISOString().split('T')[0],
      order_display: Number(req.body.order_display || req.body.order || 1),
      image: req.file ? req.file.filename : '',
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateNews = async (req, res, next) => {
  try {
    const existing = await NewsEvent.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'News item not found' });

    existing.heading = req.body.heading ?? existing.heading;
    existing.description = req.body.description ?? existing.description;
    existing.date = req.body.date ?? existing.date;
    existing.order_display = Number(
      req.body.order_display ?? req.body.order ?? existing.order_display
    );
    if (req.file) existing.image = req.file.filename;
    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteNews = async (req, res, next) => {
  try {
    await NewsEvent.findByIdAndDelete(req.params.id);
    res.json({ message: 'News event deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- BIBLE WORDS ---
exports.getBibleWords = async (req, res, next) => {
  try {
    const list = await BibleWord.find().sort({ order_display: 1, createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.createBibleWord = async (req, res, next) => {
  try {
    const item = await BibleWord.create({
      quote: req.body.quote,
      verses: req.body.verses,
      date: req.body.date || new Date().toISOString().split('T')[0],
      order_display: Number(req.body.order_display || req.body.order || 1),
      image: req.file ? req.file.filename : '',
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateBibleWord = async (req, res, next) => {
  try {
    const existing = await BibleWord.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Bible quote not found' });

    existing.quote = req.body.quote ?? existing.quote;
    existing.verses = req.body.verses ?? existing.verses;
    existing.date = req.body.date ?? existing.date;
    existing.order_display = Number(
      req.body.order_display ?? req.body.order ?? existing.order_display
    );
    if (req.file) existing.image = req.file.filename;
    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteBibleWord = async (req, res, next) => {
  try {
    await BibleWord.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bible quote deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- FOOD DONATIONS ---
exports.getFoodDonations = async (req, res, next) => {
  try {
    const list = await FoodDonation.find().sort({ date: -1, createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.deleteFoodDonation = async (req, res, next) => {
  try {
    await FoodDonation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Food donation entry deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- GENERIC PERSON DIRECTORY CRUD FACTORY (Board, Former, Trust, Administration) ---
const makePersonCrud = (Model, label) => ({
  getAll: async (req, res, next) => {
    try {
      const list = await Model.find().sort({ order_display: 1, createdAt: 1 });
      res.json(list);
    } catch (e) {
      next(e);
    }
  },
  create: async (req, res, next) => {
    try {
      const item = await Model.create({
        name: req.body.name,
        designation: req.body.designation || '',
        order_display: Number(req.body.order_display || req.body.order || 1),
        image: req.file ? req.file.filename : '',
      });
      res.status(201).json(item);
    } catch (e) {
      next(e);
    }
  },
  update: async (req, res, next) => {
    try {
      const existing = await Model.findById(req.params.id);
      if (!existing) return res.status(404).json({ message: `${label} not found` });

      existing.name = req.body.name ?? existing.name;
      existing.designation = req.body.designation ?? existing.designation;
      existing.order_display = Number(
        req.body.order_display ?? req.body.order ?? existing.order_display
      );
      if (req.file) existing.image = req.file.filename;
      await existing.save();
      res.json(existing);
    } catch (e) {
      next(e);
    }
  },
  remove: async (req, res, next) => {
    try {
      await Model.findByIdAndDelete(req.params.id);
      res.json({ message: `${label} deleted successfully` });
    } catch (e) {
      next(e);
    }
  },
});

exports.boardDirectors = makePersonCrud(BoardDirector, 'Board Director');
exports.formerDirectors = makePersonCrud(FormerDirector, 'Former Director');
exports.trustMembers = makePersonCrud(TrustMember, 'Trust Member');
exports.administration = makePersonCrud(Administration, 'Administration member');

// --- SISTERS WHO WORKED HERE ---
exports.getSisters = async (req, res, next) => {
  try {
    const list = await Sister.find().sort({ order_display: 1, createdAt: 1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.createSister = async (req, res, next) => {
  try {
    const item = await Sister.create({
      name: req.body.name,
      designation: req.body.designation || '',
      from_date: req.body.from_date || '',
      to_date: req.body.to_date || '',
      order_display: Number(req.body.order_display || req.body.order || 1),
      image: req.file ? req.file.filename : '',
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateSister = async (req, res, next) => {
  try {
    const existing = await Sister.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Sister record not found' });

    existing.name = req.body.name ?? existing.name;
    existing.designation = req.body.designation ?? existing.designation;
    existing.from_date = req.body.from_date ?? existing.from_date;
    existing.to_date = req.body.to_date ?? existing.to_date;
    existing.order_display = Number(
      req.body.order_display ?? req.body.order ?? existing.order_display
    );
    if (req.file) existing.image = req.file.filename;
    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteSister = async (req, res, next) => {
  try {
    await Sister.findByIdAndDelete(req.params.id);
    res.json({ message: 'Sister record deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- CARETAKERS & OFFICE STAFF ---
exports.getCaretakers = async (req, res, next) => {
  try {
    const list = await CaretakerStaff.find().sort({ order_display: 1, createdAt: 1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.createCaretaker = async (req, res, next) => {
  try {
    const b = req.body;
    const item = await CaretakerStaff.create({
      name: b.name,
      designation: b.designation || '',
      mobile_whatsapp: b.mobile_whatsapp || b.mobileWhatsApp || '',
      mobile_second: b.mobile_second || b.second_mobile || '',
      email: b.email || '',
      qualification: b.qualification || '',
      aadhaar: b.aadhaar || '',
      order_display: Number(b.order_display || b.orderDisplay || 1),
      parish: b.parish || '',
      forane: b.forane || '',
      blood_group: b.blood_group || b.bloodGroup || '',
      dob: b.dob || '',
      feast_day: b.feast_day || b.feastDay || '',
      address: b.address || '',
      photo: req.file ? req.file.filename : '',
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateCaretaker = async (req, res, next) => {
  try {
    const existing = await CaretakerStaff.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Staff record not found' });

    const b = req.body;
    existing.name = b.name ?? existing.name;
    existing.designation = b.designation ?? existing.designation;
    existing.mobile_whatsapp = b.mobile_whatsapp ?? b.mobileWhatsApp ?? existing.mobile_whatsapp;
    existing.mobile_second = b.mobile_second ?? b.second_mobile ?? existing.mobile_second;
    existing.email = b.email ?? existing.email;
    existing.qualification = b.qualification ?? existing.qualification;
    existing.aadhaar = b.aadhaar ?? existing.aadhaar;
    existing.order_display = Number(
      b.order_display ?? b.orderDisplay ?? existing.order_display
    );
    existing.parish = b.parish ?? existing.parish;
    existing.forane = b.forane ?? existing.forane;
    existing.blood_group = b.blood_group ?? b.bloodGroup ?? existing.blood_group;
    existing.dob = b.dob ?? existing.dob;
    existing.feast_day = b.feast_day ?? b.feastDay ?? existing.feast_day;
    existing.address = b.address ?? existing.address;
    if (req.file) existing.photo = req.file.filename;

    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteCaretaker = async (req, res, next) => {
  try {
    await CaretakerStaff.findByIdAndDelete(req.params.id);
    res.json({ message: 'Caretaker / staff deleted successfully' });
  } catch (e) {
    next(e);
  }
};

// --- MESSAGES ---
exports.getMessages = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status === '0' || req.query.status === '1') {
      filter.status = Number(req.query.status);
    }
    const list = await Message.find(filter).sort({ createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.markMessageChecked = async (req, res, next) => {
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { status: 1 },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Message not found' });
    res.json(updated);
  } catch (e) {
    next(e);
  }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted successfully' });
  } catch (e) {
    next(e);
  }
};
