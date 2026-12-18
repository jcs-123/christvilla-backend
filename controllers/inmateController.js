const Inmate = require('../models/Inmate');

const parseJSONField = (val, fallback) => {
  if (!val) return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
};

exports.getInmates = async (req, res, next) => {
  try {
    const list = await Inmate.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (e) {
    next(e);
  }
};

exports.getInmateById = async (req, res, next) => {
  try {
    const inmate = await Inmate.findById(req.params.id);
    if (!inmate) return res.status(404).json({ message: 'Inmate not found' });
    res.json(inmate);
  } catch (e) {
    next(e);
  }
};

exports.createInmate = async (req, res, next) => {
  try {
    const b = req.body;
    const inmate = await Inmate.create({
      regno: b.regno,
      name: b.name,
      dob: b.dob || '',
      date: b.date || '',
      address: b.address || '',
      father: b.father || '',
      mother: b.mother || '',
      spouse: b.spouse || '',
      age: b.age || '',
      religion: b.religion || '',
      sex: b.sex || '',
      previous_job: b.previous_job || '',
      diseases: b.diseases || '',
      disability: b.disability || '',
      mental_health: b.mental_health || '',
      height: b.height || '',
      weight: b.weight || '',
      identification_mark: b.identification_mark || '',
      joining_reason: b.joining_reason || '',
      treatments: b.treatments || '',
      habits: b.habits || '',
      willingness: b.willingness || '',
      free_jobs: b.free_jobs || '',
      relatives: b.relatives || '',
      status: b.status || 'A',
      photo: req.file ? req.file.filename : '',
      spouseDetails: parseJSONField(b.spouseDetails, {}),
      childrenDetails: parseJSONField(b.childrenDetails, [{}, {}, {}, {}]),
      siblingsDetails: parseJSONField(b.siblingsDetails, [{}, {}, {}]),
    });
    res.status(201).json(inmate);
  } catch (e) {
    next(e);
  }
};

exports.updateInmate = async (req, res, next) => {
  try {
    const existing = await Inmate.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Inmate not found' });

    const b = req.body;
    const scalarFields = [
      'regno',
      'name',
      'dob',
      'date',
      'address',
      'father',
      'mother',
      'spouse',
      'age',
      'religion',
      'sex',
      'previous_job',
      'diseases',
      'disability',
      'mental_health',
      'height',
      'weight',
      'identification_mark',
      'joining_reason',
      'treatments',
      'habits',
      'willingness',
      'free_jobs',
      'relatives',
      'status',
    ];
    scalarFields.forEach((field) => {
      if (b[field] !== undefined) existing[field] = b[field];
    });

    if (b.spouseDetails !== undefined) {
      existing.spouseDetails = parseJSONField(b.spouseDetails, existing.spouseDetails);
    }
    if (b.childrenDetails !== undefined) {
      existing.childrenDetails = parseJSONField(
        b.childrenDetails,
        existing.childrenDetails
      );
    }
    if (b.siblingsDetails !== undefined) {
      existing.siblingsDetails = parseJSONField(
        b.siblingsDetails,
        existing.siblingsDetails
      );
    }
    if (req.file) {
      existing.photo = req.file.filename;
    }

    await existing.save();
    res.json(existing);
  } catch (e) {
    next(e);
  }
};

exports.deleteInmate = async (req, res, next) => {
  try {
    await Inmate.findByIdAndDelete(req.params.id);
    res.json({ message: 'Inmate record deleted successfully' });
  } catch (e) {
    next(e);
  }
};
