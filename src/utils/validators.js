const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/;
const licensePlateRegex = /^[A-Z]{4}[0-9]{3}$/;

export const normalizeVin = (vin) => {
  return String(vin).trim().toUpperCase();
};

export const normalizeLicensePlate = (licensePlate) => {
  return String(licensePlate).trim().toUpperCase();
};

export const isValidVin = (vin) => {
  const normalizedVin = normalizeVin(vin);
  return vinRegex.test(normalizedVin);
};

export const isValidLicensePlate = (licensePlate) => {
  const normalizedLicensePlate = normalizeLicensePlate(licensePlate);
  return licensePlateRegex.test(normalizedLicensePlate);
};