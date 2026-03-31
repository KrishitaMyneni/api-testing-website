const mongoose = require('mongoose');

const apiTestSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  method: {
    type: String,
    enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    required: true,
  },
  statusCode: {
    type: Number,
  },
  responseTime: {
    type: Number,
  },
  responseData: {
    type: mongoose.Schema.Types.Mixed,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ApiTest', apiTestSchema);
