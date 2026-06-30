import mongoose from "mongoose";

const plateAssignmentSchema = new mongoose.Schema(
  {
    vin: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      minlength: 17,
      maxlength: 17
    },
    licensePlate: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      minlength: 7,
      maxlength: 7
    }
  },
  {
    timestamps: true,
    versionKey: false,
    bufferCommands: false
  }
);

const PlateAssignment = mongoose.model(
  "PlateAssignment",
  plateAssignmentSchema
);

export default PlateAssignment;