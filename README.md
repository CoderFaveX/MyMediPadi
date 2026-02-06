# 🏥 MyMediPadi
### Mobile Health Record & Appointment Booking System (Prototype)

MyMediPadi is a **mobile-first healthcare appointment and medical record prototype** that allows patients to book doctor appointments, view test results, and manage their health information digitally.

This project was developed as a **software engineering group assignment** to demonstrate the **Software Prototyping Model** in a real-life healthcare scenario.

---

# 📌 Problem Statement

Many small clinics and hospitals still rely on:

- paper records
- manual appointment booking
- long waiting queues
- lost test results

These problems cause:

❌ delays  
❌ double bookings  
❌ poor record keeping  
❌ bad patient experience  

---

# 🎯 Proposed Solution

MyMediPadi provides:

✅ digital appointment booking  
✅ secure authentication  
✅ online medical results access  
✅ centralized patient records  

All through a simple **mobile application + backend API**.

---

# 🧠 Development Approach (Prototyping Technique)

We adopted the **Software Prototyping Model**:

### Steps followed:

1. Requirements gathering
2. Quick design
3. Rapid prototype build
4. User feedback
5. Refinement
6. Final working prototype

This allows:

- faster testing
- early feedback
- reduced development risk
- better usability

---

# 🚀 Features Implemented (Prototype Scope)

## 👤 Authentication
- Register (name, email, password, role)
- Email verification (Brevo SMTP)
- Login (Passport local strategy)
- Session-based authentication
- Logout

## 📅 Appointment System
- Book appointment
- Prevent double booking
- View my appointments
- Cancel appointment
- Doctor schedule view

## 🧾 Medical Records
- Upload results (PDF/images)
- View results history

## 🛠 Admin (Basic)
- View users
- View appointments
- Manage records

## 🎨 UI
- Clean, simple, mobile-friendly interface
- Built with React Native (Expo)

---

# ❌ Not Included (Out of scope for prototype)

To keep the project feasible:

- Payments
- Push notifications
- Real-time chat
- Lab integrations
- Advanced security (OAuth, 2FA)
- Deployment scaling

---

# 🧱 Tech Stack

## Mobile
- React Native (Expo)

## Backend
- Node.js
- Express
- Passport.js (authentication)

## Database
- PostgreSQL (Supabase) OR SQLite (local dev only)

## Email
- Brevo SMTP

# 📸 Screenshots

## 🔐 Login
![Login Screen](./screenshots/login.png)

## 📝 Register
![Register Screen](./screenshots/register.png)

## 🏠 Home Dashboard
![Home](./screenshots/home.png)

## 📅 Book Appointment
![Appointment](./screenshots/medical_records.png)
