# 🛥️ Smart Yacht Event Planner & Memory Vault

A full-stack yacht management, booking, and event planning platform designed to provide a seamless experience for **customers, fleet managers, and administrators**.

The system combines yacht discovery and booking with marina management, event planning, payments, reviews, notifications, weather information, a personal Memory Vault, customer support, and comprehensive administrative tools.

---

## ✨ Features

### 👤 Role-Based Access Control

The platform supports three user roles with dedicated functionality:

* **Customer**

  * Browse yachts and marinas
  * Search and filter yachts
  * Create and manage bookings
  * Make payments
  * View invoices and payment history
  * Add reviews and ratings
  * Save favorite yachts
  * Manage personal memories
  * Create support tickets
  * Receive notifications

* **Fleet Manager**

  * Manage assigned yachts
  * Manage bookings
  * Approve or reject booking requests
  * Monitor yacht availability
  * View fleet-related information

* **Administrator**

  * Manage users
  * Manage yachts and yacht images
  * Manage marinas
  * Manage amenities
  * Manage events
  * Monitor bookings and payments
  * Manage platform settings
  * View audit logs
  * Generate reports
  * Monitor revenue and customer activity

---

## 🛥️ Yacht Management

* Browse available yachts
* Yacht detail pages
* Yacht search and filtering
* Yacht images and galleries
* Marina association
* Amenities
* Availability information
* Yacht reviews and ratings
* Favorite/wishlist functionality
* Admin yacht management

---

## 📅 Booking & Event Management

The booking system provides an end-to-end reservation workflow.

* Create bookings
* Booking status management
* Booking history
* Booking approval/rejection
* Booking status history
* Event discovery
* Event details
* Event management
* Customer booking dashboard
* Fleet manager booking dashboard

---

## 💳 Payments & Invoices

A complete payment workflow is included for demonstration purposes.

* Payment processing workflow
* Payment records
* Payment history
* Booking payment status
* Automatic invoice generation
* Printable/downloadable receipts
* Payment success and failure pages

> **Note:** The current implementation uses a simulated payment workflow. A production payment provider such as Stripe or PayPal can be integrated later.

---

## ⭐ Reviews & Favorites

Customers can interact with yachts through:

* Ratings
* Reviews
* Favorite/wishlist functionality
* Review management

---

## 🧠 Memory Vault

The **Memory Vault** allows customers to preserve personal memories related to their yacht experiences.

* Memory timeline
* Gallery view
* Memory uploads
* Memory files
* Personal memory management

---

## 🌊 Marina & Weather Management

The system includes dedicated marina functionality.

* Browse marinas
* Marina details
* Yachts available at each marina
* Marina search and sorting
* Weather information
* Cached weather data

Weather information is retrieved using **Open-Meteo**, which does not require an API key.

---

## 🔔 Notifications

Users receive notifications for important system events, including:

* Booking confirmations
* Booking status updates
* Booking cancellations
* Payment confirmations
* Support ticket replies
* New booking notifications for administrators

---

## 🎫 Customer Support

A built-in support ticket system allows customers and administrators to communicate.

* Create support tickets
* View support tickets
* Ticket status management
* Threaded replies
* Support notifications

---

## 📊 Admin Dashboard & Reports

The administration console provides centralized system management.

### Dashboard

* System statistics
* Booking information
* Revenue overview
* Customer information
* Activity monitoring

### Reports

* Booking reports
* Revenue reports
* Customer reports
* Marina reports
* PDF report generation
* CSV data export

### Audit Logging

Important administrative activities are recorded through the audit log system.

---

# 🛠️ Technology Stack

| Layer            | Technology                  |
| ---------------- | --------------------------- |
| Backend          | Laravel / PHP               |
| Frontend         | React.js                    |
| SPA Architecture | Inertia.js                  |
| Styling          | Tailwind CSS                |
| Build Tool       | Vite                        |
| Database         | SQLite / MySQL / PostgreSQL |
| Authentication   | Laravel Authentication      |
| API / Weather    | Open-Meteo                  |
| PDF Generation   | Laravel PDF workflow        |
| Package Manager  | Composer / npm              |

---

# 🎨 UI & Design

The application uses a modern nautical-inspired interface designed around a clean, premium visual style.

### Design characteristics

* Responsive layouts
* Modern card-based UI
* Rounded components
* Navy and indigo color palette
* Editorial-style typography
* Responsive navigation
* Dark and light themes
* Interactive UI components
* Mobile-friendly layouts

### Theme Support

The application includes a complete **Dark / Light mode** system.

The selected theme:

* Automatically detects the operating system preference
* Persists across page reloads
* Updates the entire application
* Works across authentication, dashboards, forms, and content pages

---

# 📁 Project Structure

```text
smart-yacht-event-planner/
│
├── app/
│   ├── Console/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/
│   ├── Notifications/
│   ├── Providers/
│   └── Services/
│
├── bootstrap/
│
├── config/
│
├── database/
│   ├── migrations/
│   └── seeders/
│
├── public/
│
├── resources/
│   ├── css/
│   ├── js/
│   │   ├── Components/
│   │   ├── Context/
│   │   ├── Layouts/
│   │   └── Pages/
│   └── views/
│
├── routes/
│
├── storage/
│
├── artisan
├── composer.json
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

# 🚀 Installation & Setup

## Requirements

Make sure the following are installed:

* PHP 8.2+
* Composer
* Node.js 18+
* npm
* SQLite, MySQL, or PostgreSQL
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/dewsithmenuka/smart-yacht-event-planner.git

cd smart-yacht-event-planner
```

---

## 2. Install PHP Dependencies

```bash
composer install
```

---

## 3. Install Frontend Dependencies

```bash
npm install
```

---

## 4. Configure Environment

Create your environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

---

## 5. Configure the Database

The default configuration uses SQLite.

Create the database:

```bash
touch database/database.sqlite
```

Then run migrations and seed the database:

```bash
php artisan migrate --seed
```

You can alternatively configure MySQL or PostgreSQL through the `.env` file.

---

## 6. Create Storage Link

```bash
php artisan storage:link
```

---

## 7. Start the Application

Start the Laravel development server:

```bash
php artisan serve
```

In another terminal, start the Vite development server:

```bash
npm run dev
```

The application will then be available at:

```text
http://127.0.0.1:8000
```

---

# 👥 Demo Accounts

The database seeders provide sample accounts for testing.

| Role          | Email                       | Password   |
| ------------- | --------------------------- | ---------- |
| Administrator | `admin@smartyacht.test`     | `password` |
| Fleet Manager | `manager@smartyacht.test`   | `password` |
| Fleet Manager | `manager2@smartyacht.test`  | `password` |
| Customer      | `customer@smartyacht.test`  | `password` |
| Customer      | `customer2@smartyacht.test` | `password` |
| Customer      | `customer3@smartyacht.test` | `password` |

> ⚠️ These credentials are intended for development and demonstration only. Change them before using the application in a production environment.

---

# 🌱 Database Seeders

The project includes dedicated seeders for the major application modules.

```text
RoleSeeder
AdminSeeder
FleetManagerSeeder
CustomerSeeder
MarinaSeeder
AmenitySeeder
YachtSeeder
EventSeeder
BookingSeeder
PaymentSeeder
DatabaseSeeder
```

Run all seeders with:

```bash
php artisan db:seed
```

Or run an individual seeder:

```bash
php artisan db:seed --class=YachtSeeder
```

---

# 📸 Yacht & Marina Images

The application includes a curated collection of yacht, boat, and marina photography.

Images are selected dynamically to provide different visuals across yacht and marina cards.

Uploaded yacht or marina images take priority over the default stock imagery.

---

# 📧 Email Configuration

For development, email can be configured to use Laravel's log mail driver.

Emails will then be stored in:

```text
storage/logs/laravel.log
```

For actual email delivery, configure SMTP credentials in `.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_ENCRYPTION=
MAIL_FROM_ADDRESS=
MAIL_FROM_NAME=
```

---

# 🌤️ Weather Service

Weather data is provided through **Open-Meteo**.

The service:

* Requires no API key
* Retrieves marina weather information
* Caches weather results
* Refreshes cached weather periodically

The weather service can be found at:

```text
app/Services/WeatherService.php
```

---

# ⚙️ Scheduled Tasks

The project includes a scheduled weather refresh command.

Run the Laravel scheduler during development:

```bash
php artisan schedule:work
```

The application can also use Laravel's queue system if asynchronous processing is enabled:

```bash
php artisan queue:work
```

---

# 🔐 Security

The project includes:

* Role-based authorization
* CSRF protection
* Request validation
* Authentication
* Password management
* Authorization middleware
* Environment-based configuration
* Audit logging
* Protected admin routes

Sensitive environment variables should **never** be committed to the repository.

---

# 🚧 Future Improvements

The current application provides a complete working foundation, with the following improvements suitable for future versions:

* [ ] Integrate Stripe or PayPal for real payments
* [ ] Add automated feature and unit tests
* [ ] Add real-time notifications
* [ ] Add real-time chat
* [ ] Move uploaded files to cloud storage such as Amazon S3
* [ ] Add advanced analytics
* [ ] Add native Excel `.xlsx` exports
* [ ] Improve marina and amenity management
* [ ] Add automated CI/CD pipelines
* [ ] Deploy production infrastructure

---

# 🎓 Project Purpose

This project was developed as a **full-stack web application** demonstrating practical implementation of:

* Software architecture
* Database design
* Role-based access control
* RESTful application development
* Full-stack development
* Frontend component architecture
* Authentication and authorization
* Transaction workflows
* File management
* Reporting
* API integration
* Responsive UI development

---

# 👨‍💻 Author

**Menuka Dewsith**

Computer Science Undergraduate

GitHub: **@dewsithmenuka**

---

## 📄 License

This project is intended primarily for educational, portfolio, and demonstration purposes.
