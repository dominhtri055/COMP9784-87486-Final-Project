import PlateAssignment from "../models/PlateAssignment.js";

import {
  isValidVin,
  isValidLicensePlate,
  normalizeVin,
  normalizeLicensePlate
} from "../utils/validators.js";

import { getNextAvailablePlate } from "../utils/plateGenerator.js";

export const assignLicensePlate = async (req, res, next) => {
  try {
    const rawVin = req.params.vin;

    if (!isValidVin(rawVin)) {
      return res.status(400).json({
        message: `Vin: ${rawVin} is invalid.`
      });
    }

    const vin = normalizeVin(rawVin);

    const existingAssignment = await PlateAssignment.findOne({ vin }).lean();

    if (existingAssignment) {
      return res.status(200).json({
        message: `License Plate: ${existingAssignment.licensePlate} is already assigned to Vin: ${vin}.`
      });
    }

    const licensePlate = await getNextAvailablePlate(PlateAssignment);

    const newAssignment = await PlateAssignment.create({
      vin,
      licensePlate
    });

    return res.status(200).json({
      message: `License Plate: ${newAssignment.licensePlate} is assigned to Vin: ${vin}.`
    });
  } catch (error) {
    if (error.code === 11000) {
      try {
        const vin = normalizeVin(req.params.vin);

        const existingAssignment = await PlateAssignment.findOne({
          vin
        }).lean();

        if (existingAssignment) {
          return res.status(200).json({
            message: `License Plate: ${existingAssignment.licensePlate} is already assigned to Vin: ${vin}.`
          });
        }
      } catch (innerError) {
        return next(innerError);
      }
    }

    next(error);
  }
};

export const revokeLicensePlate = async (req, res, next) => {
  try {
    const rawVin = req.params.vin;

    if (!isValidVin(rawVin)) {
      return res.status(400).json({
        message: `Vin: ${rawVin} is invalid.`
      });
    }

    const vin = normalizeVin(rawVin);

    const deletedAssignment = await PlateAssignment.findOneAndDelete({
      vin
    }).lean();

    if (!deletedAssignment) {
      return res.status(200).json({
        message: `Vin: ${vin} is not assigned a license plate.`
      });
    }

    return res.status(200).json({
      message: `License Plate: ${deletedAssignment.licensePlate} is revoked for Vin: ${vin}.`
    });
  } catch (error) {
    next(error);
  }
};

export const verifyVin = async (req, res, next) => {
  try {
    const rawVin = req.params.vin;

    if (!isValidVin(rawVin)) {
      return res.status(400).json({
        message: `Vin: ${rawVin} is invalid.`
      });
    }

    const vin = normalizeVin(rawVin);

    const assignment = await PlateAssignment.findOne({
      vin
    }).lean();

    if (!assignment) {
      return res.status(200).json({
        message: `Vin: ${vin} is not assigned a license.`
      });
    }

    return res.status(200).json({
      message: `Vin: ${vin} is assigned to License Plate: ${assignment.licensePlate}.`
    });
  } catch (error) {
    next(error);
  }
};

export const verifyLicensePlate = async (req, res, next) => {
  try {
    const rawLicensePlate = req.params.licensePlate;

    if (!isValidLicensePlate(rawLicensePlate)) {
      return res.status(400).json({
        message: `License Plate: ${rawLicensePlate} is invalid.`
      });
    }

    const licensePlate = normalizeLicensePlate(rawLicensePlate);

    const assignment = await PlateAssignment.findOne({
      licensePlate
    }).lean();

    if (!assignment) {
      return res.status(200).json({
        message: `License Plate: ${licensePlate} is not assigned a vin.`
      });
    }

    return res.status(200).json({
      message: `License Plate: ${licensePlate} is assigned to Vin: ${assignment.vin}.`
    });
  } catch (error) {
    next(error);
  }
};