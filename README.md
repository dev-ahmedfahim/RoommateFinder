# 🏠 RoomMate Finder

A modern full-stack web application that helps users discover compatible roommates based on **location**, **budget**, and **lifestyle preferences**. Users can post listings, browse available rooms, and manage their own roommate search — all in one intuitive platform.

🔗 **Live Website:** [https://rommate-finder.web.app](https://rommate-finder.web.app)

---

## ✨ Key Features

- 🔐 **User Authentication**  
  Secure login and registration system using **Firebase Auth** with support for both **Email/Password** and **Google Sign-In**.

- 📝 **Complete Listing Management (CRUD)**  
  Authenticated users can **create**, **view**, **edit**, and **delete** their own listings through a dedicated "My Listings" dashboard.

- 🎨 **Interactive UI**  
  Dynamic homepage slider and a **Featured Listings** section highlight the latest available rooms. Each listing page includes an animated "Express Interest" button that reveals contact info.

- 🛡️ **Protected Routes**  
  Routes for adding, editing, or viewing user-specific content are protected to ensure privacy and secure access.

- 🌓 **Dark Mode / Light Mode Toggle**  
  Users can toggle themes via a button in the navbar. The app remembers their preference using **localStorage**.

- 📱 **Fully Responsive Design**  
  Built with **Tailwind CSS** and **DaisyUI**, the application scales smoothly across desktop, tablet, and mobile devices.

- ✅ **User-Friendly Forms**  
  Listing forms auto-fill the user's name and email (read-only) and include client-side validation for better UX and consistency.

---

## 🛠️ Tech Stack

### 🔷 Frontend

- React
- React Router
- Tailwind CSS + DaisyUI
- Axios
- Firebase (Authentication)
- React Hot Toast & SweetAlert2 (Notifications)
- Lottie React (Animations)
- React Simple Typewriter
- React Tooltip

### 🟩 Backend

- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- CORS
- Dotenv

### 🚀 Hosting

- **Frontend:** Firebase / Netlify
- **Backend:** Vercel
