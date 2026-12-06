const AuditLog = require("../models/AuditLog");

async function getActivityLogs(req, res) {
  try {
    const logs = await AuditLog.find({
      owner: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    console.error("Get activity logs error:", error.message);

    res.status(500).json({
      message: "Could not retrieve activity history.",
    });
  }
}

module.exports = {
  getActivityLogs,
};
