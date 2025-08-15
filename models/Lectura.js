const mongoose = require('mongoose');

const lecturaSchema = new mongoose.Schema({
  timestamp: String,
  device_gid: Number,
  channel_num: String,
  channel_name: String,
  usage_kWh: Number,
  usage_W: Number,
  percentage: Number,
});

module.exports = mongoose.model('Lectura', lecturaSchema);
