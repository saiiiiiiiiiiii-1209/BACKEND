// const mongoose = require('mongoose');

// const laboratorySchema = new mongoose.Schema({
//     testId: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     patientName: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     age: {
//         type: Number,
//         required: true
//     },
//     gender: {
//         type: String,
//         enum: ['Male', 'Female', 'Other'],
//         required: true
//     },
//     phone: {
//         type: String,
//         required: true
//     },
//     email: {
//         type: String,
//         default: ''
//     },
//     bloodGroup: {
//         type: String,
//         default: ''
//     },
//     symptoms: {
//         type: String,
//         default: ''
//     },
//     testName: {
//         type: String,
//         enum: ['2D-Echocardiogram', 'Electrocardiogram', 'Treadmill Test'],
//         required: true
//     },
//     testDate: {
//         type: String,
//         required: true
//     },
//     testTime: {
//         type: String,
//         required: true
//     },
//     status: {
//         type: String,
//         enum: ['Pending', 'In Progress', 'Completed'],
//         default: 'Pending'
//     },
//     // Reference to source (appointment or registered patient)
//     sourceId: {
//         type: String,
//         default: null
//     },
//     sourceType: {
//         type: String,
//         enum: ['appointment', 'patient', null],
//         default: null
//     },
//     // Test results
//     results: {
//         type: mongoose.Schema.Types.Mixed,
//         default: {}
//     },
//     reportGenerated: {
//         type: Boolean,
//         default: false
//     },
//     reportDate: {
//         type: String,
//         default: null
//     }
// }, {
//     timestamps: true
// });

// // Index for better search performance
// laboratorySchema.index({ patientName: 'text', phone: 'text', testName: 1 });

// module.exports = mongoose.model('Laboratory', laboratorySchema);

const mongoose = require('mongoose');

const laboratorySchema = new mongoose.Schema({
    testId: {
        type: String,
        required: true,
        unique: true,
        default: function() {
            return `LAB-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        }
    },
    patientId: {
        type: String,
        required: true
    },
    patientName: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        default: ''
    },
    bloodGroup: {
        type: String,
        default: ''
    },
    symptoms: {
        type: String,
        default: ''
    },
    testName: {
        type: String,
        enum: ['2D-Echocardiogram', 'Electrocardiogram', 'Treadmill Test'],
        required: true
    },
    testDate: {
        type: String,
        required: true,
        default: function() {
            return new Date().toISOString().split('T')[0];
        }
    },
    testTime: {
        type: String,
        required: true,
        default: function() {
            return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
        }
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending'
    },
    // Reference to source patient
    sourceId: {
        type: String,
        required: true
    },
    // Track if patient is in lab (true = in lab, false = cancelled/removed)
    isInLab: {
        type: Boolean,
        default: true
    },
    // Track if patient should show in registered list (true = show, false = hide)
    showInRegistered: {
        type: Boolean,
        default: false
    },
    results: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    reportGenerated: {
        type: Boolean,
        default: false
    },
    reportDate: {
        type: String,
        default: null
    },
    reportData: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    }
}, {
    timestamps: true
});

// Index for better search performance
laboratorySchema.index({ patientName: 'text', phone: 'text', testName: 1 });
laboratorySchema.index({ sourceId: 1, isInLab: 1 });

module.exports = mongoose.model('Laboratory', laboratorySchema);