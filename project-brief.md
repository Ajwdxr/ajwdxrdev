# 📄 project-brief.md

## 1. Overview

**Project Name:** Personal Developer Portfolio
**Owner:** Mohamad Ajwad

**Goal:**
Create a modern, clean portfolio website to showcase both web development and software programming projects. The site should be simple, fast, and deployable within a few hours, while still looking professional.

---

## 2. Objective

- Present yourself as a **web developer + software programmer**
- Showcase selected projects (web apps & systems)
- Provide a clear way for people to contact you
- Build something scalable for future improvements

---

## 3. Target Audience

- Potential clients
- Employers / recruiters
- Collaborators

---

## 4. Tech Stack

### Core Stack

- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Language: JavaScript (or TypeScript)
- Deployment: Vercel

### Key Libraries

- Theme toggle: next-themes
- Icons: lucide-react

---

## 5. Features (Scope Control – Max 5)

1. Hero Section
   - Name, title, tagline

2. Projects Showcase
   - 3–5 projects
   - Title, description, tech, link

3. Skills Section
   - Frontend / Backend / Tools

4. Dark/Light Mode Toggle
   - Default: Dark

5. Contact Section
   - Email, GitHub, optional WhatsApp

---

## 6. Pages / Structure

Single Page Layout

```
/ (Home)
 ├── Hero
 ├── About
 ├── Projects
 ├── Skills
 └── Contact
```

---

## 7. UI/UX Direction

- Style: Minimal, modern
- Theme: Dark (default) + toggle
- Font: Inter / Poppins

### Color Suggestion

- Background: #0f172a
- Primary: #3b82f6
- Text: white / gray

---

## 8. Build Plan (Step-by-Step)

### Phase 1 – Setup

- Create Next.js app
- Install Tailwind CSS
- Setup folder structure

### Phase 2 – Layout

- Create layout (navbar + container)
- Add empty sections

### Phase 3 – Content

- Fill real content
- Add projects & skills

### Phase 4 – Styling

- Apply Tailwind
- Make responsive

### Phase 5 – Theme Toggle

- Implement dark/light mode

### Phase 6 – Polish

- Hover effects
- Smooth scrolling

### Phase 7 – Deploy

- Push to GitHub
- Deploy on Vercel

---

## 9. Folder Structure

```
/app
  /components
    Navbar.jsx
    Hero.jsx
    Projects.jsx
    Skills.jsx
    Contact.jsx
  /data
    projects.js
  page.jsx
```

---

## 10. Data Example

```js
export const projects = [
  {
    title: "Venue Booking System",
    description: "Web app for booking venues with approval workflow",
    tech: ["Next.js", "MySQL"],
    link: "#",
  },
  {
    title: "TCMS Module",
    description: "Time & cost management system enhancement",
    tech: ["PHP", "SQL"],
    link: "#",
  },
];
```

---

## 11. Constraints

- Must be completed in a few hours
- No backend
- No authentication
- Keep it simple

---

## 12. Success Criteria

- Fast loading
- Mobile-friendly
- Clean and readable
- Clearly shows your skills
- Deployed and shareable

---

## 13. Future Enhancements

- Blog section
- Project detail pages
- Resume download
- Animations
- API integration

---
