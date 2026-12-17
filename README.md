# GleamingKids

**A children's learning platform for coding, mathematics, brainstorming, and other interactive learning areas, with a parent dashboard and child-focused learning experience.**

GleamingKids is a web application being built to help children learn through coding, mathematics, brainstorming, and other interactive learning areas, while giving parents a clean, organized dashboard and children a playful, engaging learning experience.

This repository contains the **React frontend** for the platform. Backend services are maintained separately.

---

## 🚀 Project Goals

GleamingKids is designed around two connected experiences. These are the goals for the platform, which is still in development.

### 👨‍👩‍👧 Parent Experience

- Parent account registration and login
- Parent dashboard
- Child account/profile management
- Learning progress visibility
- Account and security settings
- Clean, modern interface designed for adults

### 🧒 Child Learning Experience

- Child-friendly learning interface
- Coding section
- Mathematics section
- Brainstorming section
- Interactive educational activities
- Engaging navigation and visual design
- Age-appropriate learning experiences
- Progress-oriented learning structure

---

## 🛠️ Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | React |
| Build Tool | Vite |
| Language | JavaScript |
| Styling | CSS |
| API Communication | REST APIs |
| Backend | Node.js / Express — maintained separately |
| Database | PostgreSQL / Prisma — backend |
| Authentication | JWT / HTTP-only cookies — backend |
| Password Security | Argon2 — backend |

---

## 🏗️ Architecture

GleamingKids follows a frontend/API architecture.

```text
React / Vite Frontend
        │
        │ REST APIs
        ▼
Node.js / Express Backend
        │
        ├── PostgreSQL
        ├── Prisma
        ├── Authentication
        ├── JWT / HTTP-only cookies
        └── Argon2 password hashing
```

The frontend focuses on the user experience, navigation, forms, dashboards, and learning interfaces, while authentication, authorization, business logic, and data persistence are handled by backend services.

---

## ▶️ Getting Started

```bash
git clone https://github.com/KennyAkinbayo/gleamingkids.git
cd gleamingkids
npm install
npm run dev
```

> Features that rely on accounts or saved data require the separate backend.

---

## 🔐 Authentication & Security

Backend authentication foundations currently include:

- Parent registration
- Input validation
- Argon2 password hashing
- Duplicate-account handling
- Restrictions on client-supplied roles
- Login credential verification
- JWT utilities
- HTTP-only cookie handling

Additional authorization and end-to-end integration work is ongoing.

---

## 🎨 Product Design

GleamingKids uses two distinct visual experiences:

- A **modern, premium parent dashboard** with a clean SaaS-style interface
- A more **playful and child-friendly learning environment** for children

The goal is to make the product feel professional and trustworthy for parents while remaining engaging for young learners.

---

## 🧑🏾‍💻 My Role

I am designing and developing GleamingKids end-to-end, including:

- Product planning and UX decisions
- Frontend architecture
- React development
- UI implementation
- Navigation and forms
- Backend architecture
- REST API development
- PostgreSQL / Prisma data modeling
- Authentication and security workflows
- Testing, debugging, and ongoing development

---

## 🚧 Development Status

GleamingKids is currently under active development.

The frontend foundation, parent-facing experience, authentication architecture, and backend services are being developed incrementally as the platform moves toward a complete end-to-end learning experience.

---

## 👨🏾‍💻 Developer

**Kehinde Akinola**

GitHub: https://github.com/KennyAkinbayo  
LinkedIn: https://www.linkedin.com/in/kehindeakinola
