const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  name: String,
  docenteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('Subject', SubjectSchema);
