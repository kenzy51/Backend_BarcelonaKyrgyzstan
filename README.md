# Barcelona Kyrgyzstan Backend

This repository serves as the unified backend for the **Barca Academy** and associated management systems. It is built using the **NestJS** framework, providing a scalable and modular architecture.

---

## 📂 Project Structure

This is a monorepo-style setup containing the following core modules:

* **`barca-academy`**: The primary backend service for academy management.
* **`backend_admin`**: Administrative dashboard services and logic.
* **`backend-jalgroup`**: Specific business logic for the Jalgroup integration.

---

## 🚀 Tech Stack

* **Framework:** [NestJS](https://nestjs.com/)
* **Language:** TypeScript
* **Database:** PostgreSQL (via TypeORM)
* **Caching/Session:** Redis
* **Storage:** Amazon S3 / Minio
* **Authentication:** Passport.js (JWT & Google OAuth2)
* **Mailing:** Nodemailer (Gmail SMTP)

---

## 🛠 Prerequisites

Ensure you have the following installed locally:
* **Node.js** (v18 or higher)
* **PostgreSQL** (Running on port 5432)
* **Redis** (Running on port 6379)
* **npm** or **yarn**

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/kenzy51/Backend_BarcelonaKyrgyzstan.git](https://github.com/kenzy51/Backend_BarcelonaKyrgyzstan.git)
   cd Backend_BarcelonaKyrgyzstan
