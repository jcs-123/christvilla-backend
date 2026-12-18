const mongoose = require('mongoose');

const familyMemberSchema = new mongoose.Schema(
  {
    name: { type: String, default: '' },
    address: { type: String, default: '' },
    qualification: { type: String, default: '' },
    age: { type: String, default: '' },
    job: { type: String, default: '' },
    salary: { type: String, default: '' },
    remarks: { type: String, default: '' },
  },
  { _id: false }
);

const inmateSchema = new mongoose.Schema(
  {
    regno: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    dob: { type: String, default: '' }, // YYYY-MM-DD
    date: { type: String, default: '' }, // Joining date YYYY-MM-DD
    address: { type: String, default: '' },
    father: { type: String, default: '' },
    mother: { type: String, default: '' },
    spouse: { type: String, default: '' },
    age: { type: String, default: '' },
    religion: { type: String, default: '' },
    sex: { type: String, default: '' },
    previous_job: { type: String, default: '' },
    diseases: { type: String, default: '' },
    disability: { type: String, default: '' },
    mental_health: { type: String, default: '' },
    height: { type: String, default: '' },
    weight: { type: String, default: '' },
    identification_mark: { type: String, default: '' },
    joining_reason: { type: String, default: '' },
    treatments: { type: String, default: '' },
    habits: { type: String, default: '' },
    willingness: { type: String, default: '' },
    free_jobs: { type: String, default: '' },
    relatives: { type: String, default: '' },
    photo: { type: String, default: '' },
    status: { type: String, default: 'A' },
    spouseDetails: { type: familyMemberSchema, default: () => ({}) },
    childrenDetails: {
      type: [familyMemberSchema],
      default: () => [{}, {}, {}, {}],
    },
    siblingsDetails: {
      type: [familyMemberSchema],
      default: () => [{}, {}, {}],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inmate', inmateSchema);
