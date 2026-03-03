

// const Laboratory = require('./Laboratorymodel');

// // ==================== CREATE LAB PATIENT ====================
// exports.createLabPatient = async (req, res) => {
//     try {
//         console.log("📝 Creating lab patient:", req.body);
        
//         const labData = req.body;
        
//         // Check if patient already in lab
//         const existingPatient = await Laboratory.findOne({
//             sourceId: labData.sourceId,
//             isInLab: true
//         });
        
//         if (existingPatient) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Patient is already in laboratory'
//             });
//         }
        
//         const newLabPatient = new Laboratory({
//             ...labData,
//             isInLab: true,
//             showInRegistered: false
//         });
        
//         await newLabPatient.save();
        
//         // ✅ IMPORTANT: Get ALL active lab patients (not just the new one)
//         const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
//         // Group by test type
//         const groupedByTest = {
//             "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
//             "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
//             "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
//         };
        
//         // Calculate statistics
//         const total = labPatients.length;
//         const male = labPatients.filter(p => p.gender === 'Male').length;
//         const female = labPatients.filter(p => p.gender === 'Female').length;

//         res.status(201).json({
//             success: true,
//             message: 'Patient added to laboratory successfully',
//             data: newLabPatient,
//             groupedByTest,  // ✅ Send updated grouped data
//             stats: { total, male, female }
//         });
//     } catch (error) {
//         console.error('❌ Error creating lab patient:', error);
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// // ==================== CANCEL LAB PATIENT (MOVE BACK TO REGISTERED) ====================
// exports.cancelLabPatient = async (req, res) => {
//     try {
//         const { id } = req.params;
        
//         console.log("❌ Cancelling lab patient:", id);
        
//         const patient = await Laboratory.findById(id);
        
//         if (!patient) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Laboratory patient not found'
//             });
//         }

//         // Soft delete - just mark as not in lab
//         patient.isInLab = false;
//         patient.showInRegistered = true;
//         patient.status = 'Cancelled';
//         await patient.save();

//         // ✅ Get updated lab data (after removal)
//         const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
//         // Group by test type
//         const groupedByTest = {
//             "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
//             "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
//             "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
//         };
        
//         // Calculate statistics
//         const total = labPatients.length;
//         const male = labPatients.filter(p => p.gender === 'Male').length;
//         const female = labPatients.filter(p => p.gender === 'Female').length;

//         res.status(200).json({
//             success: true,
//             message: 'Patient cancelled from laboratory and will appear in registered list',
//             groupedByTest,  // ✅ Send updated grouped data
//             stats: { total, male, female },
//             cancelledPatient: patient
//         });
//     } catch (error) {
//         console.error('❌ Error cancelling lab patient:', error);
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// // ==================== DELETE LAB PATIENT (PERMANENT) ====================
// exports.deleteLabPatient = async (req, res) => {
//     try {
//         const { id } = req.params;
        
//         console.log("🗑️ Permanently deleting lab patient:", id);
        
//         const patient = await Laboratory.findByIdAndDelete(id);
        
//         if (!patient) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Laboratory patient not found'
//             });
//         }

//         // ✅ Get updated lab data (after deletion)
//         const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
//         // Group by test type
//         const groupedByTest = {
//             "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
//             "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
//             "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
//         };
        
//         // Calculate statistics
//         const total = labPatients.length;
//         const male = labPatients.filter(p => p.gender === 'Male').length;
//         const female = labPatients.filter(p => p.gender === 'Female').length;

//         res.status(200).json({
//             success: true,
//             message: 'Laboratory patient deleted permanently',
//             groupedByTest,  // ✅ Send updated grouped data
//             stats: { total, male, female }
//         });
//     } catch (error) {
//         console.error('❌ Error deleting lab patient:', error);
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

const Laboratory = require('./Laboratorymodel');

// ==================== CREATE LAB PATIENT ====================
exports.createLabPatient = async (req, res) => {
    try {
        console.log("📝 Creating lab patient:", req.body);
        
        const labData = req.body;
        
        // Check if patient already in lab
        const existingPatient = await Laboratory.findOne({
            sourceId: labData.sourceId,
            isInLab: true
        });
        
        if (existingPatient) {
            return res.status(400).json({
                success: false,
                message: 'Patient is already in laboratory'
            });
        }
        
        const newLabPatient = new Laboratory({
            ...labData,
            isInLab: true,
            showInRegistered: false
        });
        
        await newLabPatient.save();
        
        // Get ALL active lab patients
        const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
        // Group by test type
        const groupedByTest = {
            "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
            "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
            "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
        };
        
        // Calculate statistics
        const total = labPatients.length;
        const male = labPatients.filter(p => p.gender === 'Male').length;
        const female = labPatients.filter(p => p.gender === 'Female').length;

        res.status(201).json({
            success: true,
            message: 'Patient added to laboratory successfully',
            data: newLabPatient,
            groupedByTest,
            stats: { total, male, female }
        });
    } catch (error) {
        console.error('❌ Error creating lab patient:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== GET ALL LAB PATIENTS ====================
exports.getAllLabPatients = async (req, res) => {
    try {
        console.log("📋 Fetching all lab patients");
        
        const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
        // Group by test type
        const groupedByTest = {
            "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
            "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
            "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
        };
        
        // Calculate statistics
        const total = labPatients.length;
        const male = labPatients.filter(p => p.gender === 'Male').length;
        const female = labPatients.filter(p => p.gender === 'Female').length;

        res.status(200).json({
            success: true,
            groupedByTest,
            stats: { total, male, female }
        });
    } catch (error) {
        console.error('❌ Error fetching lab patients:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== GET LABORATORY STATISTICS ====================
exports.getLaboratoryStats = async (req, res) => {
    try {
        console.log("📊 Fetching laboratory statistics");
        
        const labPatients = await Laboratory.find({ isInLab: true });
        
        // Calculate statistics
        const total = labPatients.length;
        const male = labPatients.filter(p => p.gender === 'Male').length;
        const female = labPatients.filter(p => p.gender === 'Female').length;
        
        // Count by test type
        const echoCount = labPatients.filter(p => p.testName === "2D-Echocardiogram").length;
        const ecgCount = labPatients.filter(p => p.testName === "Electrocardiogram").length;
        const tmtCount = labPatients.filter(p => p.testName === "Treadmill Test").length;

        res.status(200).json({
            success: true,
            stats: { total, male, female },
            testCounts: {
                "2D-Echocardiogram": echoCount,
                "Electrocardiogram": ecgCount,
                "Treadmill Test": tmtCount
            }
        });
    } catch (error) {
        console.error('❌ Error fetching lab stats:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== GET PATIENTS BY TEST TYPE ====================
exports.getPatientsByTestType = async (req, res) => {
    try {
        const { testType } = req.params;
        
        console.log(`🔍 Fetching patients for test: ${testType}`);
        
        // Map URL parameter to actual test names
        let testName;
        switch(testType) {
            case '2D-Echo':
                testName = "2D-Echocardiogram";
                break;
            case 'ECG':
                testName = "Electrocardiogram";
                break;
            case 'TMT':
                testName = "Treadmill Test";
                break;
            default:
                testName = testType;
        }
        
        const patients = await Laboratory.find({ 
            isInLab: true, 
            testName: testName 
        }).sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            testType: testName,
            count: patients.length,
            patients: patients
        });
    } catch (error) {
        console.error('❌ Error fetching patients by test type:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== GET SINGLE LAB PATIENT ====================
exports.getLabPatientById = async (req, res) => {
    try {
        const { id } = req.params;
        
        console.log(`🔍 Fetching lab patient: ${id}`);
        
        const patient = await Laboratory.findById(id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Laboratory patient not found'
            });
        }
        
        res.status(200).json({
            success: true,
            patient: patient
        });
    } catch (error) {
        console.error('❌ Error fetching lab patient:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== UPDATE LAB PATIENT ====================
exports.updateLabPatient = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        console.log(`✏️ Updating lab patient: ${id}`);
        
        const patient = await Laboratory.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Laboratory patient not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Patient updated successfully',
            patient: patient
        });
    } catch (error) {
        console.error('❌ Error updating lab patient:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== UPDATE TEST RESULTS ====================
exports.updateTestResults = async (req, res) => {
    try {
        const { id } = req.params;
        const { testResults, status } = req.body;
        
        console.log(`📝 Updating test results for patient: ${id}`);
        
        const patient = await Laboratory.findById(id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Laboratory patient not found'
            });
        }
        
        // Update test results
        if (testResults) {
            patient.testResults = testResults;
        }
        
        // Update status if provided
        if (status) {
            patient.status = status;
        }
        
        await patient.save();
        
        res.status(200).json({
            success: true,
            message: 'Test results updated successfully',
            patient: patient
        });
    } catch (error) {
        console.error('❌ Error updating test results:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== CANCEL LAB PATIENT ====================
exports.cancelLabPatient = async (req, res) => {
    try {
        const { id } = req.params;
        
        console.log("❌ Cancelling lab patient:", id);
        
        const patient = await Laboratory.findById(id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Laboratory patient not found'
            });
        }

        // Soft delete - just mark as not in lab
        patient.isInLab = false;
        patient.showInRegistered = true;
        patient.status = 'Cancelled';
        await patient.save();

        // Get updated lab data (after removal)
        const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
        // Group by test type
        const groupedByTest = {
            "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
            "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
            "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
        };
        
        // Calculate statistics
        const total = labPatients.length;
        const male = labPatients.filter(p => p.gender === 'Male').length;
        const female = labPatients.filter(p => p.gender === 'Female').length;

        res.status(200).json({
            success: true,
            message: 'Patient cancelled from laboratory and will appear in registered list',
            groupedByTest,
            stats: { total, male, female },
            cancelledPatient: patient
        });
    } catch (error) {
        console.error('❌ Error cancelling lab patient:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==================== DELETE LAB PATIENT ====================
exports.deleteLabPatient = async (req, res) => {
    try {
        const { id } = req.params;
        
        console.log("🗑️ Permanently deleting lab patient:", id);
        
        const patient = await Laboratory.findByIdAndDelete(id);
        
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Laboratory patient not found'
            });
        }

        // Get updated lab data (after deletion)
        const labPatients = await Laboratory.find({ isInLab: true }).sort({ createdAt: -1 });
        
        // Group by test type
        const groupedByTest = {
            "2D-Echocardiogram": labPatients.filter(p => p.testName === "2D-Echocardiogram"),
            "Electrocardiogram": labPatients.filter(p => p.testName === "Electrocardiogram"),
            "Treadmill Test": labPatients.filter(p => p.testName === "Treadmill Test")
        };
        
        // Calculate statistics
        const total = labPatients.length;
        const male = labPatients.filter(p => p.gender === 'Male').length;
        const female = labPatients.filter(p => p.gender === 'Female').length;

        res.status(200).json({
            success: true,
            message: 'Laboratory patient deleted permanently',
            groupedByTest,
            stats: { total, male, female }
        });
    } catch (error) {
        console.error('❌ Error deleting lab patient:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};