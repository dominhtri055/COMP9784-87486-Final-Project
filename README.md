# License Plate Assignment API

A REST API for assigning, revoking, and verifying Ontario-style licence plates against 17-character VINs. The project demonstrates API design, input validation, persistence, middleware-based security, rate limiting, and structured error handling with Node.js, Express, and MongoDB.

## Engineering Highlights

- Assigns the next available licence plate to a valid VIN
- Prevents duplicate VIN/plate assignments through application and database checks
- Verifies assignments by VIN or licence plate
- Revokes existing assignments
- Normalizes and validates VIN and licence-plate input
- Protects all licence-plate routes with an `x-api-key` middleware
- Applies database-availability middleware before request handling
- Uses Helmet, CORS, compression, and request rate limiting
- Separates routing, controllers, models, middleware, configuration, and utilities

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- JavaScript (ES modules)
- Helmet
- express-rate-limit
- CORS
- compression

## API Endpoints

All routes use the `/license-plates` prefix and require an `x-api-key` request header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `PUT` | `/license-plates/assign/:vin` | Assign a licence plate to a VIN |
| `POST` | `/license-plates/revoke/:vin` | Revoke the plate assigned to a VIN |
| `GET` | `/license-plates/verify-vin/:vin` | Look up an assignment by VIN |
| `GET` | `/license-plates/verify-license-plate/:licensePlate` | Look up an assignment by licence plate |

Example request:

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  http://localhost:3000/license-plates/verify-vin/1HGCM82633A004352
```

## Project Structure

```text
src/
├── config/          # Database/application configuration
├── controllers/     # Licence-plate business workflows
├── middleware/      # API key, DB status, 404, and error middleware
├── models/          # Mongoose persistence models
├── routes/          # Express route definitions
├── utils/           # Validation, normalization, and plate generation
├── app.js           # Express application and middleware pipeline
└── server.js        # Application entry point
```

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy `.env.example` to `.env` and update the values as needed:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/comp9784_final_project
API_KEY=your_local_api_key
```

### 3. Start MongoDB

Use a local MongoDB instance or replace `MONGODB_URI` with your own connection string.

### 4. Run the API

Development:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

## Design Notes

Assignment is idempotent for a VIN: if a VIN already has a plate, the API returns the existing assignment instead of creating a second one. Duplicate-key handling provides an additional safeguard around concurrent assignment attempts.

The API is intentionally organized around small middleware and domain-specific modules so validation, persistence, request security, and HTTP routing remain separated.

## Author

**Tri Do** — Software Development graduate based in Moncton, New Brunswick.

- Portfolio: https://tri-portfolio-pi.vercel.app/
- GitHub: https://github.com/dominhtri055
- LinkedIn: https://www.linkedin.com/in/trido2908/