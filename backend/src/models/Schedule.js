const mongoose = require('mongoose');

const ScheduleSchema = new mongoose.Schema({
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  day: String,
  startTime: String,
  endTime: String
});

module.exports = mongoose.model('Schedule', ScheduleSchema);
