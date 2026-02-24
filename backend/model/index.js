// import sequelize from "../database.js";
import sequelize from "../database.js";

import User from "./user.js";
import Role from "./Role.js";
import UserRole from "./userRole.js";
import House from "./House.js";
import Allotment from "./Allotment.js";
import AcceptanceForm from "./AcceptanceForm.js";
import Undertaking from "./undertaking.js";
import SuretyBond from "./suretyBond.js";
import Notice from "./notice.js";
import Repair from "./repair.js";
import Payment from "./payment.js";
import HouseTransfer from "./houseTransfer.js";
import AuditLog from "./auditLog.js";
import Complaint from "./complaint.js";
import Faculty from "./faculty.js";
import ResidenceRequest from "./residenceRequest.js";


/* ================= RELATIONS ================= */

// User ↔ Role (Many to Many)
User.belongsToMany(Role, { through: UserRole, foreignKey: "user_id" });
Role.belongsToMany(User, { through: UserRole, foreignKey: "role_id" });


// User ↔ Allotment
User.hasMany(Allotment, { foreignKey: "user_id" });
Allotment.belongsTo(User, { foreignKey: "user_id" });


// House ↔ Allotment
House.hasMany(Allotment, { foreignKey: "house_id" });
Allotment.belongsTo(House, { foreignKey: "house_id" });


// Allotment ↔ Acceptance Form
Allotment.hasOne(AcceptanceForm, { foreignKey: "allotment_id" });
AcceptanceForm.belongsTo(Allotment, { foreignKey: "allotment_id" });


// User ↔ Undertaking
User.hasMany(Undertaking, { foreignKey: "user_id" });
Undertaking.belongsTo(User, { foreignKey: "user_id" });

Allotment.hasMany(Undertaking, { foreignKey: "allotment_id" });
Undertaking.belongsTo(Allotment, { foreignKey: "allotment_id" });


// User ↔ Surety Bond
User.hasMany(SuretyBond, { foreignKey: "user_id" });
SuretyBond.belongsTo(User, { foreignKey: "user_id" });


// User ↔ Notices
User.hasMany(Notice, { foreignKey: "user_id" });
Notice.belongsTo(User, { foreignKey: "user_id" });

Allotment.hasMany(Notice, { foreignKey: "allotment_id" });
Notice.belongsTo(Allotment, { foreignKey: "allotment_id" });


// House ↔ Repairs
House.hasMany(Repair, { foreignKey: "house_id" });
Repair.belongsTo(House, { foreignKey: "house_id" });


// Payments
User.hasMany(Payment, { foreignKey: "user_id" });
Payment.belongsTo(User, { foreignKey: "user_id" });

Allotment.hasMany(Payment, { foreignKey: "allotment_id" });
Payment.belongsTo(Allotment, { foreignKey: "allotment_id" });


// House Transfers
User.hasMany(HouseTransfer, { foreignKey: "user_id" });
HouseTransfer.belongsTo(User, { foreignKey: "user_id" });

HouseTransfer.belongsTo(House, { as: "oldHouse", foreignKey: "old_house_id" });
HouseTransfer.belongsTo(House, { as: "newHouse", foreignKey: "new_house_id" });


// Complaints
User.hasMany(Complaint, { foreignKey: "user_id" });
Complaint.belongsTo(User, { foreignKey: "user_id" });

House.hasMany(Complaint, { foreignKey: "house_id" });
Complaint.belongsTo(House, { foreignKey: "house_id" });


// Audit Logs
User.hasMany(AuditLog, { foreignKey: "user_id" });
AuditLog.belongsTo(User, { foreignKey: "user_id" });

// User ↔ Faculty (One to One)
User.hasOne(Faculty, { foreignKey: "user_id" });
Faculty.belongsTo(User, { foreignKey: "user_id" });

// User ↔ Residence Requests
User.hasMany(ResidenceRequest, { foreignKey: "user_id" });
ResidenceRequest.belongsTo(User, { foreignKey: "user_id" });

export {
  sequelize,
  User,
  Role,
  UserRole,
  House,
  Allotment,
  AcceptanceForm,
  Undertaking,
  SuretyBond,
  Notice,
  Repair,
  Payment,
  HouseTransfer,
  AuditLog,
  Complaint,
  Faculty,
  ResidenceRequest,
};
