const AuditLog = require("../models/AuditLog");
//reusable code
async function createAuditLog(owner, action, description, req = null) {
  try {
    await AuditLog.create({
      owner,
      action,
      description,
      ipAddress: req?.ip || "Unknown",
    });
  } catch (error) {
    console.error("Audit Log Error:", error.message);
  }
}

module.exports = createAuditLog;
