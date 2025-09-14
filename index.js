#!/usr/bin/env node

import chalk from "chalk";

const title = chalk.bold.blue;
const section = chalk.bold.underline.green;
const label = chalk.bold.yellow;
const bullet = chalk.cyan("•");
const link = chalk.underline.blue;

const resume = `
${title("================================")}
${title("       Mohd Ajmal Raza")}
${title("================================")}

${section("📞 Contact:")}
  ${label("Phone:")}  +91-9670786585
  ${label("Email:")}  ajmalbly27@gmail.com
  ${label("LinkedIn:")} ${link("https://www.linkedin.com/in/mohd-ajmal-raza")}
  ${label("GitHub:")}   ${link("https://github.com/ajmal92786")}

${section("🛠 Technical Skills:")}
  ${bullet} ${chalk.bold("Languages:")} JavaScript, HTML, CSS, Python, SQL
  ${bullet} ${chalk.bold("Developer Tools:")} VS Code, Git, GitHub, Postman
  ${bullet} ${chalk.bold("Technologies/Frameworks:")} Node.js, Express, PostgreSQL, MongoDB, React, REST APIs

${section("💻 Projects:")}

${chalk.bold("1. SnapVault – A Photo Collection and Search API")} (May 2025)
   Tech Stack: Node.js, Express, Sequelize, Supabase (PostgreSQL), Jest
   ${bullet} Built RESTful API for saving, tagging, and searching photos with authentication.
   ${bullet} Integrated Supabase PostgreSQL for data persistence.
   ${bullet} Implemented tagging system and search-by-tag with date sorting.
   ${bullet} User-specific search history endpoints.
   ${bullet} Strict request validation and service-layer checks.
   ${bullet} Testing with Jest and Supertest.

${chalk.bold("2. File Upload Microservice")} (May 2025)
   Tech Stack: Node.js, Express, Multer, Sharp, Cloudinary, Sequelize, PostgreSQL, JWT
   ${bullet} Secure image upload with JWT authentication.
   ${bullet} File validation, resizing, and Cloudinary upload.
   ${bullet} Metadata stored in PostgreSQL.
   ${bullet} JWT-protected upload endpoint.

${chalk.bold("3. OAuth Server – GitHub and Google Login")} (Jun 2025)
   Tech Stack: Node.js, Express, OAuth2.0, JWT, Cookies
   ${bullet} OAuth 2.0 Authorization Code Flow without Passport.js.
   ${bullet} Token exchange with GitHub/Google.
   ${bullet} Session state with HTTP-only signed cookies.
   ${bullet} Protected /profile route with CORS and SameSite cookie settings.

${section("🎓 Education:")}
  ${bullet} B.Tech. in Computer Science and Information Technology
     Mahatma Jyotiba Phule Rohilkhand University, Bareilly (2016 - 2020)
`;

console.log(resume);
