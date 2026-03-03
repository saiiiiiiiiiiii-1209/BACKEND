

// const express = require('express');
// const router = express.Router();

// // Direct file path
// const appointmentController = require('./Appointmentcontroller.js');

// // ==================== APPOINTMENT ROUTES ====================

// // Create new appointment
// router.post('/appointments', appointmentController.createAppointment);

// // Get all appointments
// router.get('/appointments', appointmentController.getAllAppointments);

// // Get appointment statistics
// router.get('/appointments/stats', appointmentController.getAppointmentStats);

// // Get today's appointments
// router.get('/appointments/today', appointmentController.getTodaysAppointments);

// // Update full appointment (for edit)
// router.put('/appointments/:id', appointmentController.updateAppointment);

// // Update appointment status only
// router.patch('/appointments/:id/status', appointmentController.updateAppointmentStatus);

// // Delete appointment
// router.delete('/appointments/:id', appointmentController.deleteAppointment);

// module.exports = router;


const express = require('express');
const router = express.Router();
const appointmentController = require('./Appointmentcontroller.js');

router.post('/appointments', appointmentController.createAppointment);
router.get('/appointments', appointmentController.getAllAppointments);
router.get('/appointments/stats', appointmentController.getAppointmentStats);
router.get('/appointments/today', appointmentController.getTodaysAppointments);
router.put('/appointments/:id', appointmentController.updateAppointment);
router.patch('/appointments/:id/status', appointmentController.updateAppointmentStatus);
router.delete('/appointments/:id', appointmentController.deleteAppointment);

module.exports = router;