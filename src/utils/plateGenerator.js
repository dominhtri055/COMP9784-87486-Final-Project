const LETTERS_COUNT = 26;
const NUMBERS_COUNT = 1000;
const LETTER_POSITIONS = 4;

export const MAX_PLATE_INDEX =
  Math.pow(LETTERS_COUNT, LETTER_POSITIONS) * NUMBERS_COUNT - 1;

export const indexToPlate = (index) => {
  if (!Number.isInteger(index) || index < 0 || index > MAX_PLATE_INDEX) {
    throw new Error("Invalid license plate index.");
  }

  const letterIndex = Math.floor(index / NUMBERS_COUNT);
  const numberPart = index % NUMBERS_COUNT;

  let remaining = letterIndex;
  const letters = [];

  for (let i = 0; i < LETTER_POSITIONS; i++) {
    letters.unshift(String.fromCharCode(65 + (remaining % LETTERS_COUNT)));
    remaining = Math.floor(remaining / LETTERS_COUNT);
  }

  const formattedNumber = String(numberPart).padStart(3, "0");

  return `${letters.join("")}${formattedNumber}`;
};

export const getNextAvailablePlate = async (PlateAssignmentModel) => {
  const assignments = await PlateAssignmentModel.find(
    {},
    {
      licensePlate: 1,
      _id: 0
    }
  ).lean();

  const assignedPlates = new Set(
    assignments.map((assignment) => assignment.licensePlate)
  );

  for (let index = 0; index <= MAX_PLATE_INDEX; index++) {
    const licensePlate = indexToPlate(index);

    if (!assignedPlates.has(licensePlate)) {
      return licensePlate;
    }
  }

  throw new Error("No available license plates.");
};