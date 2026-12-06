const CheckIn = require("../models/CheckIn");

const ALLOWED_INTERVALS = [7, 15, 30, 60];

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const getCheckInStatus = async (req, res) => {
  try {
    let checkIn = await CheckIn.findOne({ owner: req.user._id });

    if (!checkIn) {
      const now = new Date();

      checkIn = await CheckIn.create({
        owner: req.user._id,
        intervalDays: 30,
        lastCheckIn: now,
        nextDue: addDays(now, 30),
      });
    }

    const now = new Date();

    return res.status(200).json({
      checkIn,
      status: now > checkIn.nextDue ? "overdue" : "active",
    });
  } catch (error) {
    console.error("Get check-in status error:", error.message);
    return res.status(500).json({
      message: "Could not load check-in status.",
    });
  }
};

const confirmCheckIn = async (req, res) => {
  try {
    let checkIn = await CheckIn.findOne({ owner: req.user._id });

    if (!checkIn) {
      checkIn = new CheckIn({
        owner: req.user._id,
        intervalDays: 30,
      });
    }

    const now = new Date();

    checkIn.lastCheckIn = now;
    checkIn.nextDue = addDays(now, checkIn.intervalDays);

    await checkIn.save();

    return res.status(200).json({
      message: "Check-in confirmed successfully.",
      checkIn,
      status: "active",
    });
  } catch (error) {
    console.error("Confirm check-in error:", error.message);
    return res.status(500).json({
      message: "Could not confirm check-in.",
    });
  }
};

const updateCheckInInterval = async (req, res) => {
  try {
    const intervalDays = Number(req.body.intervalDays);

    if (!ALLOWED_INTERVALS.includes(intervalDays)) {
      return res.status(400).json({
        message: "Choose an interval of 7, 15, 30 or 60 days.",
      });
    }

    let checkIn = await CheckIn.findOne({ owner: req.user._id });

    if (!checkIn) {
      const now = new Date();

      checkIn = await CheckIn.create({
        owner: req.user._id,
        intervalDays,
        lastCheckIn: now,
        nextDue: addDays(now, intervalDays),
      });
    } else {
      checkIn.intervalDays = intervalDays;
      checkIn.nextDue = addDays(checkIn.lastCheckIn, intervalDays);
      await checkIn.save();
    }

    const status = new Date() > checkIn.nextDue ? "overdue" : "active";

    return res.status(200).json({
      message: "Check-in interval updated.",
      checkIn,
      status,
    });
  } catch (error) {
    console.error("Update check-in interval error:", error.message);
    return res.status(500).json({
      message: "Could not update check-in interval.",
    });
  }
};

module.exports = {
  getCheckInStatus,
  confirmCheckIn,
  updateCheckInInterval,
};
