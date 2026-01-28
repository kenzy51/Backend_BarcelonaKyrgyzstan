Barcelona Kyrgyzstan Backend
This repository serves as the unified backend for the Barca Academy and associated management systems. It is built using the NestJS framework, providing a scalable and modular architecture for the platform's services.

📂 Project Structure
This is a monorepo-style setup containing the following core modules:

barca-academy: The primary backend service for academy management.

backend_admin: Administrative dashboard services and logic.

backend-jalgroup: Specific business logic for the Jalgroup integration.

🚀 Tech Stack
Framework: NestJS

Language: TypeScript

Database: PostgreSQL (via TypeORM)

Caching/Session: Redis

Storage: Amazon S3 / Minio

Authentication: Passport.js (JWT & Google OAuth2)

Mailing: Nodemailer (Gmail SMTP)

🛠 Prerequisites
Ensure you have the following installed locally:

Node.js (v18 or higher)

PostgreSQL (Running on port 5432)

Redis (Running on port 6379)

npm or yarn

⚙️ Installation & Setup
Clone the repository:

Bash
git clone https://github.com/kenzy51/Backend_BarcelonaKyrgyzstan.git
cd Backend_BarcelonaKyrgyzstan
Navigate to a module (e.g., barca-academy):

Bash
cd barca-academy
npm install
Environment Variables: Create a .env file in the module folder (use .example.env as a template). Ensure your local PostgreSQL credentials match:

Code snippet
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=root
DB_NAME=barca
Database Setup: Ensure the database exists in your local PostgreSQL:

SQL
CREATE DATABASE barca;
🏃 Running the App
Bash
# Development mode
npm run start

# Watch mode (Auto-reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
🛡 Security Note
[!IMPORTANT] Never commit your .env file to the repository. Ensure .env is listed in your .gitignore to protect sensitive keys like AWS credentials, Google App secrets, and database passwords.

📄 License
This project is MIT licensed.
