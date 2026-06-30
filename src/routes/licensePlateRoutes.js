import express from "express";

import {
  assignLicensePlate,
  revokeLicensePlate,
  verifyVin,
  verifyLicensePlate
} from "../controllers/licensePlateController.js";

const router = express.Router();

router.put("/assign/:vin", assignLicensePlate);
router.post("/revoke/:vin", revokeLicensePlate);
router.get("/verify-vin/:vin", verifyVin);
router.get("/verify-license-plate/:licensePlate", verifyLicensePlate);

export default router;