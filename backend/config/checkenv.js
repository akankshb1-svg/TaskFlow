const dotenv = require('dotenv');

const result = dotenv.config();

console.log("ENV FILE ERROR:", result.error);
console.log("ENV KEYS:", Object.keys(result.parsed || {}));
console.log("MONGO EXISTS:", !!process.env.MONGODB_URI);