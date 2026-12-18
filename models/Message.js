const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    subject: { type: String, default: '' },
    msg: { type: String, required: true },
    status: { type: Number, default: 0 }, // 0 = unread, 1 = checked
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
