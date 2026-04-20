# ☕ Get Me A Chai

> A crowdfunding platform for creators — where your fans can buy you a chai and fund your projects.

![Next.js](https://img.shields.io/badge/Next.js-16.2.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)
![Razorpay](https://img.shields.io/badge/Payments-Razorpay-blue?logo=razorpay)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?logo=tailwindcss)
![NextAuth](https://img.shields.io/badge/Auth-NextAuth.js-purple)

---

## 📖 Overview

**Get Me A Chai** is a full-stack crowdfunding web application inspired by platforms like Buy Me a Coffee. It enables content creators to receive financial support directly from their fans. Fans can visit a creator's public profile page, leave a message, and make a payment — all with a seamless Razorpay-powered checkout experience.

---

 Features

- 🔐 **GitHub OAuth Authentication** via NextAuth.js
- 👤 **Personal Creator Profile Pages** — each creator gets a unique public URL (`/username`)
- 💳 **Razorpay Payment Integration** — secure order creation and signature-based payment verification
- 🏆 **Top Supporters Leaderboard** — displays the top 10 donors sorted by amount
- 🖼️ **Customizable Profiles** — profile picture, cover photo, name, username
- 📊 **Creator Dashboard** — manage your profile and Razorpay credentials
- 🔔 **Toast Notifications** — real-time feedback using `react-toastify`
- 📱 **Fully Responsive** — works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16.2.0 (App Router) |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS v4 |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | NextAuth.js v4 (GitHub OAuth) |
| **Payments** | Razorpay |
| **Notifications** | React Toastify |
| **Font** | Geist Sans, Geist Mono, Inter (Google Fonts) |

---

## 📁 Project Structure

```
get-me-a-chai/
├── app/
│   ├── [username]/         # Dynamic public profile page for each creator
│   ├── about/              # About page
│   ├── api/
│   │   ├── auth/           # NextAuth route handler
│   │   └── razorpay/       # Razorpay payment webhook & verification
│   ├── dashboard/          # Protected creator dashboard
│   ├── login/              # Login page
│   ├── layout.js           # Root layout (Navbar, Footer, SessionWrapper)
│   └── page.js             # Landing / Home page
│
├── components/
│   ├── Dashboard.js        # Dashboard form (profile management)
│   ├── Footer.js           # Footer component
│   ├── Navbar.js           # Responsive Navbar with auth-aware dropdown
│   ├── PaymentPage.js      # Creator profile & payment UI
│   └── SessionWrapper.js   # Client-side NextAuth session provider
│
├── actions/
│   └── useractions.js      # Server Actions: fetchuser, fetchpayments, initiate, updateProfile
│
├── models/
│   ├── User.js             # Mongoose User model
│   └── Payment.js          # Mongoose Payment model
│
├── db/
│   └── connectDb.js        # MongoDB connection utility (singleton pattern)
│
├── public/                 # Static assets (GIFs, images)
├── .env.local              # Environment variables (not committed)
├── next.config.mjs         # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json
```

---

## 🗄️ Database Models

### User
| Field | Type | Description |
|---|---|---|
| `email` | String | User email (required) |
| `name` | String | Display name |
| `username` | String | Unique username for public profile URL |
| `profilepic` | String | URL of profile picture |
| `coverpic` | String | URL of cover photo |
| `razorpayid` | String | Creator's Razorpay Key ID |
| `razorpaysecret` | String | Creator's Razorpay Key Secret |
| `createdAt` | Date | Account creation timestamp |

### Payment
| Field | Type | Description |
|---|---|---|
| `name` | String | Donor's name (required) |
| `to_user` | String | Creator's username (required) |
| `oid` | String | Razorpay Order ID (required) |
| `message` | String | Message from donor |
| `amount` | Number | Payment amount in INR |
| `done` | Boolean | Payment verification status (default: `false`) |
| `createdAt` | Date | Payment timestamp |

---

## 🔄 Payment Flow

```
1. Fan enters name, message, and amount on creator's profile page
2. Client calls `initiate()` Server Action
3. Server creates a Razorpay order using creator's API keys
4. A pending Payment document is saved to MongoDB (done: false)
5. Razorpay Checkout modal opens in the browser
6. Fan completes payment on Razorpay
7. Razorpay POSTs to /api/razorpay with signature
8. Server verifies the HMAC signature
9. Payment document is updated (done: true)
10. Fan is redirected to creator profile with a success toast
```

---

