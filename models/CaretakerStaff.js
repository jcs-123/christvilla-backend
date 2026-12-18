const mongoose = require('mongoose');

const caretakerStaffSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, default: '', trim: true },
    mobile_whatsapp: { type: String, default: '' },
    mobile_second: { type: String, default: '' },
    email: { type: String, default: '' },
    qualification: { type: String, default: '' },
    aadhaar: { type: String, default: '' },
    order_display: { type: Number, default: 1 },
    parish: { type: String, default: '' },
    forane: { type: String, default: '' },
    blood_group: { type: String, default: '' },
    dob: { type: String, default: '' },
    feast_day: { type: String, default: '' },
    address: { type: String, default: '' },
    photo: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CaretakerStaff', caretakerStaffSchema);
