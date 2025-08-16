const mongoose = require('mongoose');

const ConfigurationSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    serviceType: { type: String, required: true, enum: ['wms', 'wfs', 'sos'] },
    // A flexible field to store the specific parameters for each service type
    params: { type: Object, required: true },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Configuration', ConfigurationSchema);