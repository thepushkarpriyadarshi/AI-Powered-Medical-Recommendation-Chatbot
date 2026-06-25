const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

router.post("/", async (req, res) => {
  try {
    const {
      userId,
      doctorId,
      doctorName,
      specialization,
      location,
      appointmentDate,
      appointmentTime,
    } = req.body;

    if (!appointmentDate || !appointmentTime) {
      return res.status(400).json({
        message: "Appointment date and time are required.",
      });
    }

    const existingAppointment = await Appointment.findOne({
      userId,
      doctorId,
      appointmentDate,
      appointmentTime,
      status: "Pending",
    });

    if (existingAppointment) {
      return res.status(400).json({
        message: "You already requested this doctor for the selected date and time.",
      });
    }

    const appointment = await Appointment.create({
      userId,
      doctorId,
      doctorName,
      specialization,
      location,
      appointmentDate,
      appointmentTime,
      status: "Pending",
    });

    res.status(201).json({
      message: "Appointment request sent successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.patch("/:id/cancel", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      {
        status: "Cancelled",
      },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Confirmed", "Rejected", "Cancelled", "Pending"].includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.json({
      message: `Appointment ${status} successfully`,
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;