const nodemailer = require('nodemailer');
const SliderImage = require('../models/SliderImage');
const NewsEvent = require('../models/NewsEvent');
const BibleWord = require('../models/BibleWord');
const GalleryAlbum = require('../models/GalleryAlbum');
const GalleryPhoto = require('../models/GalleryPhoto');
const FoodDonation = require('../models/FoodDonation');
const BoardDirector = require('../models/BoardDirector');
const FormerDirector = require('../models/FormerDirector');
const TrustMember = require('../models/TrustMember');
const Sister = require('../models/Sister');
const CaretakerStaff = require('../models/CaretakerStaff');
const Inmate = require('../models/Inmate');
const Benefactor = require('../models/Benefactor');
const Message = require('../models/Message');

const sendOptionalEmail = async ({ subject, html, replyTo }) => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return false;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'christvilla@adtjcs.com',
      to: process.env.ADMIN_EMAIL || 'christvillapoorhomes@gmail.com',
      replyTo,
      subject,
      html,
    });
    return true;
  } catch (err) {
    console.warn('Optional SMTP notification skipped/failed:', err.message);
    return false;
  }
};

exports.getHomeData = async (req, res, next) => {
  try {
    const [slider, newsEvents, thumbnails, bibleWords] = await Promise.all([
      SliderImage.find().sort({ order_display: 1, createdAt: -1 }),
      NewsEvent.find().sort({ order_display: 1, createdAt: -1 }),
      GalleryAlbum.find().sort({ order_display: 1, createdAt: -1 }),
      BibleWord.find().sort({ order_display: 1, createdAt: -1 }),
    ]);
    res.json({ slider, newsEvents, thumbnails, bibleWords });
  } catch (error) {
    next(error);
  }
};

exports.getPhotoGallery = async (req, res, next) => {
  try {
    const { id } = req.params;
    const album = await GalleryAlbum.findById(id);
    if (!album) {
      return res.status(404).json({ message: 'Gallery album not found' });
    }
    const photos = await GalleryPhoto.find({ album: id }).sort({ createdAt: 1 });
    res.json({ album, photos });
  } catch (error) {
    next(error);
  }
};

exports.submitFoodDonation = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const phone = (req.body.phone || req.body.no || '').trim();
    const date = (req.body.date || '').trim();
    const food = (req.body.food || '').trim();

    if (!name || !phone || !date || !food) {
      return res
        .status(400)
        .json({ message: 'Name, contact number, date, and food meal type are required.' });
    }

    const record = await FoodDonation.create({ name, phone, date, food });

    await sendOptionalEmail({
      subject: 'Food Donation',
      html: `<p>${name} shows interest to donate food on ${date} for ${food}. Please contact at ${phone}.</p>`,
    });

    res.status(201).json({
      message: 'Thank you! Your food donation request has been submitted successfully.',
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

exports.submitContactMessage = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const phone = (req.body.phone || '').trim();
    const subject = (req.body.subject || '').trim();
    const msg = (req.body.message || req.body.msg || '').trim();

    if (!name || !msg) {
      return res.status(400).json({ message: 'Name and message are required.' });
    }

    const saved = await Message.create({
      name,
      email,
      phone,
      subject,
      msg,
      status: 0,
    });

    await sendOptionalEmail({
      subject: subject ? `${subject}: ${name}` : `Website Contact: ${name}`,
      replyTo: email || undefined,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone}</p><p><strong>Message:</strong> ${msg}</p>`,
    });

    res.status(201).json({
      message: 'Your message has been sent successfully. We will get back to you soon.',
      data: saved,
    });
  } catch (error) {
    next(error);
  }
};

exports.getBoardOfDirectors = async (req, res, next) => {
  try {
    const data = await BoardDirector.find().sort({ order_display: 1, createdAt: 1 });
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getFormerDirectors = async (req, res, next) => {
  try {
    const data = await FormerDirector.find().sort({ order_display: 1, createdAt: 1 });
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getTrustMembers = async (req, res, next) => {
  try {
    const data = await TrustMember.find().sort({ order_display: 1, createdAt: 1 });
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getSisters = async (req, res, next) => {
  try {
    const data = await Sister.find().sort({ order_display: 1, createdAt: 1 });
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getCaretakers = async (req, res, next) => {
  try {
    const data = await CaretakerStaff.find().sort({ order_display: 1, createdAt: 1 });
    res.json(data);
  } catch (error) {
    next(error);
  }
};

exports.getTodaysBirthdays = async (req, res, next) => {
  try {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayMonthDay = `-${mm}-${dd}`;

    const inmates = await Inmate.find({
      dob: { $regex: `${todayMonthDay}$` },
    }).select('name dob photo regno');

    res.json(inmates);
  } catch (error) {
    next(error);
  }
};

exports.getTodaysSponsors = async (req, res, next) => {
  try {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const today = `${yyyy}-${mm}-${dd}`;

    const sponsors = await Benefactor.find({
      $or: [
        { preffered_date: today },
        {
          sponsoring_date: today,
          $or: [
            { preffered_date: '' },
            { preffered_date: null },
            { preffered_date: '0000-00-00' },
          ],
        },
      ],
    });

    res.json({ date: today, sponsors });
  } catch (error) {
    next(error);
  }
};
