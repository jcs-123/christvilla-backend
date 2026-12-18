const Benefactor = require('../models/Benefactor');

exports.getBenefactors = async (req, res, next) => {
  try {
    const list = await Benefactor.find().sort({ sponsoring_date: -1, createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.getUnavailableDates = async (req, res, next) => {
  try {
    const grouped = await Benefactor.aggregate([
      {
        $group: {
          _id: '$sponsoring_date',
          count: { $sum: 1 },
          hasFullDay: {
            $sum: { $cond: [{ $eq: ['$sponsoring_time', 'fullDay'] }, 1, 0] },
          },
        },
      },
      {
        $match: {
          $or: [{ count: { $gte: 3 } }, { hasFullDay: { $gt: 0 } }],
        },
      },
      {
        $project: {
          _id: 0,
          sponsoring_date: '$_id',
        },
      },
    ]);

    res.json(grouped.map((g) => g.sponsoring_date));
  } catch (e) {
    next(e);
  }
};

exports.getAvailableTimes = async (req, res, next) => {
  try {
    const { date, excludeId } = req.query;
    if (!date) {
      return res.json({ availableTimes: ['BreakFast', 'Lunch', 'Tiffin', 'fullDay'] });
    }

    const filter = { sponsoring_date: date };
    if (excludeId) {
      filter._id = { $ne: excludeId };
    }

    const existing = await Benefactor.find(filter).select('sponsoring_time');
    const booked = existing.map((b) => b.sponsoring_time);

    if (booked.includes('fullDay')) {
      return res.json({ availableTimes: [] });
    }

    if (booked.length === 0) {
      return res.json({
        availableTimes: ['BreakFast', 'Lunch', 'Tiffin', 'fullDay'],
      });
    }

    const allMealSlots = ['BreakFast', 'Lunch', 'Tiffin'];
    const availableTimes = allMealSlots.filter((slot) => !booked.includes(slot));
    return res.json({ availableTimes });
  } catch (e) {
    next(e);
  }
};

exports.createBenefactor = async (req, res, next) => {
  try {
    const b = req.body;
    const item = await Benefactor.create({
      name: b.name,
      parish: b.parish || '',
      sponsoring_date: b.sponsoring_date || b.sponsoringDate,
      sponsoring_time: b.sponsoring_time || b.sponsoringTime,
      preffered_date: b.preffered_date || b.preferredDate || '',
      prayer_intention: b.prayer_intention || b.prayerIntention || '',
      address: b.address || '',
    });
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

exports.updateBenefactor = async (req, res, next) => {
  try {
    const existing = await Benefactor.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Benefactor not found' });

    const b = req.body;
    existing.name = b.name ?? existing.name;
    existing.parish = b.parish ?? existing.parish;
    existing.sponsoring_date =
      b.sponsoring_date ?? b.sponsoringDate ?? existing.sponsoring_date;
    existing.sponsoring_time =
      b.sponsoring_time ?? b.sponsoringTime ?? existing.sponsoring_time;
    existing.preffered_date =
      b.preffered_date ?? b.preferredDate ?? existing.preffered_date;
    existing.prayer_intention =
      b.prayer_intention ?? b.prayerIntention ?? existing.prayer_intention;
    existing.address = b.address ?? existing.address;

    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteBenefactor = async (req, res, next) => {
  try {
    await Benefactor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Benefactor deleted successfully' });
  } catch (e) {
    next(e);
  }
};
