# Workingo — Implementation-Ready Project Specification

> **Project:** Workingo  
> **Project Type:** Single-page corporate recruitment / job portal company website  
> **Frontend:** React.js + Tailwind CSS  
> **Deployment:** Docker + Vercel  
> **UI/UX Reference:** https://themewagon.github.io/inazuma-tailwind/  
> **Status:** Ready for implementation

---

## 1. Project Overview

Workingo is a professional, responsive single-page corporate website for a recruitment/job portal brand.

The website is a **company/brand presentation website**, not a full job marketplace, applicant tracking system, or recruitment management platform.

The primary goals are:

- Present Workingo's company identity.
- Explain the company's mission and vision.
- Present recruitment and staffing services.
- Explain why clients/candidates should choose Workingo.
- Clearly communicate the recruitment/placement process.
- Provide strong contact and enquiry CTAs.
- Deliver a polished, responsive, SEO-friendly website.

The source requirement document explicitly defines the scope as a responsive single-page corporate website and excludes a full job marketplace/recruitment management system.

---

## 2. UI/UX Direction

Use the ThemeWagon **Inazuma Tailwind** landing page as the primary visual reference.

Reference:
- https://themewagon.github.io/inazuma-tailwind/

### Design characteristics to follow

- Modern corporate landing-page layout.
- Clean white/light backgrounds with strong accent colors.
- Large, high-impact hero section.
- Generous whitespace.
- Rounded cards and subtle shadows.
- Clear typography hierarchy.
- Strong primary CTA buttons.
- Icon-based service presentation.
- Alternating content/image sections.
- Responsive navigation.
- Section-based single-page scrolling.
- Professional contact form.
- Clean footer with grouped links.
- Subtle hover and scroll animations without overloading the UI.

The reference contains sections such as Hero, About, Services, Portfolio/content cards, CTA, Team/Testimonials, FAQ, Contact, and Footer. For Workingo, only the sections relevant to the approved project scope should be implemented.

### Important

Do **not** copy the reference site's content, branding, images, or company identity. Use it only as a UI/UX and layout reference.

---

# 3. Approved Website Scope

## 3.1 Header / Navigation

Navigation should contain:

- Workingo logo
- About
- Mission & Vision
- Services
- Why Choose Us
- How It Works
- Contact

### Desktop

- Sticky/fixed navigation.
- Transparent or light header initially depending on hero design.
- Header becomes solid/light with subtle shadow after scrolling.
- Primary CTA: `Connect With Us`.

### Mobile

- Logo on left.
- Hamburger menu on right.
- Slide-down/mobile menu.
- Navigation closes after selecting a section.

---

# 4. Page Structure

Recommended section order:

```text
Header
  ↓
Hero
  ↓
About Us
  ↓
Mission & Vision
  ↓
Services
  ↓
Why Choose Us
  ↓
How It Works
  ↓
CTA
  ↓
Contact
  ↓
Footer
```

---

# 5. Hero Section

## Objective

Immediately communicate what Workingo does and provide a strong conversion path.

### Content

- Small eyebrow/tagline
- Main headline
- Short company introduction
- Primary CTA
- Secondary CTA if required
- Supporting recruitment/talent visual

### Suggested structure

```text
[Small Label]

Connecting Businesses With
The Right Talent

Short description about Workingo's recruitment,
staffing and talent solutions.

[Connect With Us] [Learn More]

                    [Recruitment / Talent Image]
```

### Requirements

- Full-width responsive section.
- Large heading.
- Strong contrast.
- Optional background shapes/gradient.
- Hero image must be optimized.
- Avoid excessive animation.
- CTA must scroll to Contact or relevant section.

---

# 6. About Us

## Objective

Introduce Workingo and establish credibility.

### Content

- Section eyebrow: `About Us`
- Heading
- Company introduction
- What Workingo does
- Supporting image/illustration
- Optional highlights/statistics

### Layout

Desktop:

```text
┌───────────────────────┬───────────────────────┐
│ About content         │ Image / Illustration  │
│                       │                       │
│ Heading               │                       │
│ Description           │                       │
│ Highlights            │                       │
└───────────────────────┴───────────────────────┘
```

Mobile:

```text
Heading
Description
Highlights
Image
```

---

# 7. Mission & Vision

Use two visually distinct cards.

## Mission

Display the approved company mission statement.

## Vision

Display the approved company vision statement.

### Optional

- Core Values
- Philosophy
- Goals

Only display these if supplied/approved by the client.

### Suggested UI

```text
┌──────────────────────────┐
│ Target / Mission Icon    │
│ Mission                  │
│ Approved mission text    │
└──────────────────────────┘

┌──────────────────────────┐
│ Vision Icon              │
│ Vision                   │
│ Approved vision text     │
└──────────────────────────┘
```

---

# 8. Services

The requirement document identifies the following services:

1. Recruitment Services
2. Staffing Solutions
3. Talent Acquisition
4. Executive Search
5. Career Consultancy
6. Other client-confirmed services

Each service should be represented as a reusable card.

### Service card

```text
[Icon]

Service Name

Short service description.

[Learn More / Contact]
```

### UI

- 3-column desktop grid.
- 2-column tablet grid.
- 1-column mobile grid.
- Hover elevation.
- Subtle icon animation.
- Consistent card height where practical.

---

# 9. Why Choose Us

Display 3–6 company strengths/differentiators.

The actual strengths must be confirmed by the client.

Possible UI structure:

```text
01  Industry Understanding
    Short approved description

02  Quality Talent Matching
    Short approved description

03  Professional Process
    Short approved description

04  Responsive Support
    Short approved description
```

Do not invent company achievements, statistics, certifications, or claims without client approval.

---

# 10. How It Works

The source requirements define this process:

```text
01 Connect
      ↓
02 Understand Requirements
      ↓
03 Candidate / Opportunity Matching
      ↓
04 Screening & Evaluation
      ↓
05 Successful Placement
```

### UI Recommendation

Desktop:

```text
[01] ───── [02] ───── [03] ───── [04] ───── [05]
Connect   Understand  Matching    Screening  Placement
```

Mobile:

```text
01 Connect
   ↓
02 Understand Requirements
   ↓
03 Candidate / Opportunity Matching
   ↓
04 Screening & Evaluation
   ↓
05 Successful Placement
```

Use numbered step indicators and connecting lines.

---

# 11. Call-To-Action Section

Use a visually strong CTA block before Contact.

### Suggested content

**Ready to connect with the right opportunity or talent?**

Short supporting text.

Primary button:

`Connect With Us`

Secondary option:

`WhatsApp Us`

The actual WhatsApp number must be supplied by the client.

---

# 12. Contact Section

The requirement document specifies:

- Email
- Phone
- WhatsApp
- Address
- Contact form

### Contact information cards

```text
Email
Phone
WhatsApp
Address
```

### Contact form

Fields:

- Name
- Email
- Phone
- Message

The source document also mentions a simple contact form with Name, Email, Phone and Message.

### Form behavior

Client-side validation:

- Name required.
- Email required and valid.
- Phone validation.
- Message required.
- Submit button loading state.
- Success state.
- Error state.

### Enquiry delivery

The client must provide the WhatsApp number that should receive enquiries.

The implementation should keep the enquiry-delivery mechanism configurable rather than hard-coding business data into components.

---

# 13. AI Chatbot Concept

## Objective

Add a lightweight, modern AI chatbot concept to the Workingo website to help visitors quickly understand Workingo's services and navigate to relevant sections.

The chatbot is an **optional enhancement to the corporate website**, not a full recruitment-management or candidate-processing system.

## UI/UX

Add a floating chatbot launcher in the bottom-right corner.

### Launcher

```text
        ┌──────────────┐
        │  Workingo AI │
        └──────────────┘
                 ●
              💬
```

Requirements:

- Fixed bottom-right position.
- Circular or rounded launcher.
- Subtle pulse/hover animation.
- Accessible label such as `Open Workingo AI Assistant`.
- Must not cover important mobile UI or CTA buttons.

## Chat Window

Desktop:

```text
┌─────────────────────────────────┐
│ Workingo AI                ×    │
├─────────────────────────────────┤
│                                 │
│ Hi! I'm Workingo AI.            │
│ How can I help you today?       │
│                                 │
│ [Our Services]                  │
│ [How It Works]                  │
│ [Contact Workingo]              │
│ [WhatsApp Us]                   │
│                                 │
├─────────────────────────────────┤
│ Type your message...       Send │
└─────────────────────────────────┘
```

Mobile:

- Chat window should use a responsive width.
- On very small screens, use most of the available viewport width.
- Keep close/minimize controls accessible.
- Prevent background interaction when the modal-style chat is open where appropriate.

## Initial Quick Actions

Provide quick-action buttons:

- `What services do you offer?`
- `How does Workingo work?`
- `Why choose Workingo?`
- `How can I contact you?`
- `WhatsApp Workingo`

The quick actions should scroll the visitor to the appropriate website section or provide a concise answer.

## AI Conversation Concept

The chatbot can answer questions related to:

- Workingo company information.
- Recruitment services.
- Staffing solutions.
- Talent acquisition.
- Executive search.
- Career consultancy.
- Workingo's process.
- Why choose Workingo.
- Contact information.
- WhatsApp contact.
- General website navigation.

The chatbot should **not** claim to:

- Apply for jobs.
- Guarantee employment.
- Make hiring decisions.
- Evaluate candidates.
- Store resumes.
- Access private candidate data.
- Access an employer's recruitment system.
- Provide legal or employment guarantees.

If a visitor asks something outside the available Workingo information, respond with a helpful limitation message and direct them to Contact/WhatsApp.

## AI Architecture

Keep the chatbot architecture provider-independent.

Recommended structure:

```text
src/
├── components/
│   └── chatbot/
│       ├── Chatbot.jsx
│       ├── ChatbotButton.jsx
│       ├── ChatbotWindow.jsx
│       ├── ChatMessage.jsx
│       ├── QuickActions.jsx
│       └── ChatInput.jsx
│
├── data/
│   └── chatbot.js
│
└── lib/
    └── chatbot.js
```

Separate:

```text
UI
 ↓
chatbot service
 ↓
AI provider/API
```

Do not tightly couple the UI to a specific AI vendor.

## Development Mode

The initial implementation may use a local/mock response layer so the complete UI can be developed without requiring an AI API.

Example:

```text
User:
"What services do you offer?"

Assistant:
"Workingo provides recruitment services, staffing solutions,
talent acquisition, executive search and career consultancy."
```

## Production AI Integration

If a real AI provider is added later:

```text
React Frontend
      ↓
Secure Backend/API
      ↓
AI Provider
```

**Never call a private AI API key directly from the React browser application.**

The frontend may call a secure backend endpoint such as:

```text
POST /api/chat
```

The backend is responsible for:

- Authentication/security where required.
- AI API communication.
- Prompt/system instructions.
- Rate limiting.
- Abuse protection.
- Request validation.
- Logging where appropriate.
- Protecting provider API keys.

## Knowledge / System Prompt

The production chatbot should be restricted to approved Workingo information.

Concept:

```text
You are Workingo AI Assistant.

Your role is to help website visitors understand Workingo's
approved company information, services, process and contact options.

Use only approved Workingo information.

Do not invent:
- company statistics
- job openings
- salaries
- certifications
- client names
- employee information
- guarantees
- recruitment decisions

If information is unavailable, say that you do not have that
information and direct the visitor to the Workingo contact options.
```

The final production prompt should be maintained outside UI components.

## Chatbot Configuration

Potential environment variables:

```env
VITE_CHATBOT_ENABLED=true
VITE_CHATBOT_MODE=mock
```

If a secure backend is introduced, private provider keys must exist **only on the backend/server environment**, never in `VITE_*` variables.

## Privacy

The initial chatbot should avoid collecting unnecessary personal information.

Do not request:

- Passwords.
- Payment information.
- Sensitive personal information.
- Private recruitment data.

If a visitor wants to make an enquiry, direct them to the approved Contact/WhatsApp flow.

## Accessibility

Implement:

- Keyboard-accessible launcher.
- Accessible close button.
- Proper labels.
- Visible focus states.
- `aria-expanded` on launcher.
- `aria-label` for controls.
- Logical focus management.
- Screen-reader-friendly message structure.

## Performance

- Lazy-load chatbot UI where practical.
- Do not load a large AI SDK on the initial page if it is not required.
- Mock mode should add minimal JavaScript.
- Avoid opening the chatbot automatically.
- Do not block page rendering.

## Scope

The chatbot is a **website assistant concept**.

The following remain out of scope unless separately approved:

- Candidate AI screening.
- Resume analysis.
- Automated job applications.
- Employer recruitment automation.
- Interview scheduling.
- AI hiring decisions.
- Candidate database.
- Persistent user accounts.
- Human-agent live chat platform.
- Full conversational CRM.

# 14. Footer

Footer should contain:

### Column 1

- Workingo logo
- Short company description

### Column 2 — Quick Links

- About
- Mission & Vision
- Services
- Why Choose Us
- How It Works
- Contact

### Column 3 — Contact

- Email
- Phone
- WhatsApp
- Address

### Bottom row

- Privacy Policy
- Terms & Conditions
- Copyright
- Social links

Legal content must be supplied or approved by the client.

---

# 15. Pages / Routing

The project is primarily a **single-page website**.

Required route:

```text
/
```

Optional legal routes, if approved:

```text
/privacy-policy
/terms-and-conditions
```

Do not add job-search, candidate-dashboard, employer-dashboard, login, registration, application tracking, or recruitment-management routes unless the scope is formally expanded.

---

# 16. React.js Architecture

Use a component-based architecture.

Recommended structure:

```text
workingo/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Container.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── Icon.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── MissionVision.jsx
│   │       ├── Services.jsx
│   │       ├── WhyChooseUs.jsx
│   │       ├── HowItWorks.jsx
│   │       ├── CTA.jsx
│   │       └── Contact.jsx
│   │
│   ├── data/
│   │   ├── navigation.js
│   │   ├── services.js
│   │   ├── strengths.js
│   │   └── processSteps.js
│   │
│   ├── hooks/
│   │   └── useScrollSpy.js
│   │
│   ├── lib/
│   │   └── contact.js
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

# 17. Recommended Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- JavaScript / JSX
- HTML5
- CSS3

## Recommended supporting libraries

Use only when needed:

- `lucide-react` — icons
- `react-hook-form` — contact form management
- `zod` — form validation if required
- `framer-motion` — subtle UI animations
- `react-helmet-async` — SEO metadata management if required

Avoid unnecessary dependencies.

---

# 18. Tailwind CSS Design System

Create reusable design tokens/classes instead of repeatedly writing arbitrary values.

## Colors

Final brand colors must be supplied/approved by the client.

Until branding is approved, use a neutral professional palette with one configurable primary accent.

Example conceptual tokens:

```text
primary
primary-dark
primary-light
secondary
surface
background
text
text-muted
border
success
error
```

Do not permanently hard-code temporary colors throughout the components.

---

# 19. Typography

Use a modern professional sans-serif font.

Recommended approach:

```text
Heading:
Large / bold / strong line-height

Body:
Readable / medium contrast / relaxed line-height

Labels:
Small / uppercase or semibold
```

Typography should be responsive.

Example:

```text
Hero:
text-4xl → sm:text-5xl → lg:text-6xl

Section heading:
text-3xl → lg:text-4xl

Body:
text-base → lg:text-lg
```

---

# 20. Responsive Breakpoints

The site must work across:

- Mobile: 320px+
- Small mobile: 375px+
- Tablet: 768px+
- Laptop: 1024px+
- Desktop: 1280px+
- Large desktop: 1536px+

Test at minimum:

```text
320 × 568
375 × 667
390 × 844
768 × 1024
1024 × 768
1280 × 720
1440 × 900
1920 × 1080
```

---

# 21. UX Requirements

## Navigation

- Smooth scrolling.
- Active section indication where practical.
- Mobile menu.
- Sticky header.
- Keyboard accessible.

## Buttons

Primary buttons must have:

- Hover state.
- Focus state.
- Disabled state.
- Loading state where applicable.

## Forms

- Visible validation messages.
- Accessible labels.
- Keyboard navigation.
- Success/error feedback.

## Accessibility

Target good WCAG practices:

- Semantic HTML.
- Proper heading hierarchy.
- Alt text.
- Keyboard navigation.
- Visible focus states.
- Sufficient color contrast.
- Accessible form labels.
- ARIA only where necessary.

---

# 22. Animation Guidelines

Use animations to improve perceived quality, not to distract.

Recommended:

- Fade/slide-in on section entry.
- Card hover elevation.
- Button hover transition.
- Header transition on scroll.
- Mobile menu transition.

Avoid:

- Excessive parallax.
- Large blocking animations.
- Long loading animations.
- Auto-playing video unless explicitly requested.

Respect:

```css
prefers-reduced-motion
```

where practical.

---

# 23. SEO Requirements

The source requirements explicitly include:

- SEO title.
- Keywords.
- Meta description.
- Favicon.
- Sitemap.
- robots.txt.
- Canonical URL.
- Image optimization.
- Alt text.

### Initial metadata

```text
Title:
Workingo | Recruitment & Talent Solutions

Description:
Workingo connects businesses with the right talent through professional recruitment, staffing and talent solutions.

Canonical:
https://<client-domain>/
```

The final title, description, keywords, domain and company claims must be approved by the client.

---

# 24. Assets

Expected client-provided assets:

- Logo
- Favicon
- Brand colors
- Company images
- Service images/icons if preferred
- Approved content
- Social media links

Recommended asset structure:

```text
src/assets/images/
├── logo.svg
├── favicon.svg
├── hero/
├── about/
├── services/
└── general/
```

### Image requirements

- Use WebP/AVIF where supported.
- Compress large images.
- Provide meaningful `alt` text.
- Avoid oversized source images.
- Use responsive image dimensions.

---

# 25. Content Configuration

Business content should be separated from presentation components.

Example:

```js
export const services = [
  {
    title: "Recruitment Services",
    description: "...",
    icon: "..."
  },
  {
    title: "Staffing Solutions",
    description: "...",
    icon: "..."
  }
];
```

This makes content updates easier without modifying UI components.

---

# 26. Environment Variables

Create:

```text
.env.example
```

Possible variables:

```env
VITE_SITE_URL=
VITE_WHATSAPP_NUMBER=
VITE_CONTACT_EMAIL=
VITE_CONTACT_PHONE=
```

Do not commit real secrets.

Important: Vite `VITE_*` variables are exposed to the browser. Never put private API keys or secrets in them.

---

# 27. Contact Form Implementation

Because this is a frontend-focused single-page site, the contact form should use a clearly defined enquiry delivery method.

Possible implementation options:

### Option A — WhatsApp

Generate a WhatsApp message from the form data.

```text
Name:
Email:
Phone:
Message:
```

Then open the configured WhatsApp number.

### Option B — External form/email service

Use a client-approved service if required.

### Option C — Backend API

Only add a backend if the client requests server-side enquiry storage/email processing.

**Default implementation should remain lightweight and within the approved single-page scope.**

---

# 28. Docker Setup

The application must be containerized.

Recommended production architecture:

```text
React + Vite
      ↓
npm run build
      ↓
dist/
      ↓
Nginx
      ↓
Docker container
```

## Dockerfile requirements

Use a multi-stage build:

```text
Stage 1:
Node image
Install dependencies
Build React application

Stage 2:
Nginx image
Copy dist/
Serve static application
```

Example implementation concept:

```dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

Pin the Node version used by the project and keep it consistent across local development and CI.

---

# 29. Nginx Configuration

For SPA routing, Nginx must fall back to `index.html`.

Concept:

```nginx
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

---

# 30. Docker Compose

Development/staging compose file:

```yaml
services:
  workingo:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "8080:80"
    restart: unless-stopped
```

Run:

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

---

# 31. Vercel Deployment

Vercel is the primary web deployment target.

## Recommended deployment flow

```text
GitHub
   ↓
Vercel
   ↓
Build
   ↓
Production Deployment
```

### Vercel build configuration

```text
Framework:
Vite

Build command:
npm run build

Output directory:
dist
```

### Deployment steps

1. Push project to GitHub.
2. Create/import project in Vercel.
3. Select repository.
4. Confirm Vite framework detection.
5. Configure environment variables.
6. Deploy.
7. Connect client domain.
8. Verify HTTPS.
9. Test all sections and links.
10. Test mobile and desktop layouts.

---

# 32. Docker + Vercel Strategy

Docker and Vercel serve different purposes.

### Docker

Use Docker for:

- Local development consistency.
- Staging.
- Production environments that support containers.
- Nginx/static hosting validation.

### Vercel

Use Vercel for:

- Git-based deployment.
- Preview deployments.
- Production deployment.
- CDN delivery.
- HTTPS.
- Domain connection.

The React application should remain platform-independent so the same source can be deployed through either route.

---

# 33. Git Workflow

Recommended branches:

```text
main
develop
feature/*
fix/*
```

Example:

```bash
git checkout -b feature/homepage
git add .
git commit -m "feat: implement Workingo homepage"
git push origin feature/homepage
```

Recommended commit format:

```text
feat:
fix:
refactor:
style:
docs:
chore:
```

---

# 34. Component Rules

Each component should have one clear responsibility.

Good:

```text
Hero.jsx
Services.jsx
Contact.jsx
Footer.jsx
```

Avoid:

```text
Everything.jsx
```

Reusable UI should be extracted:

```text
Button
Container
SectionHeading
ServiceCard
ProcessStep
ContactCard
```

---

# 35. Data-Driven Sections

Keep repeated content in data files.

Example:

```text
services.js
strengths.js
processSteps.js
navigation.js
```

This avoids duplicated JSX and makes future client content changes easier.

---

# 36. Performance Requirements

Target:

- Fast initial page load.
- Optimized images.
- Minimal JavaScript.
- Lazy-load below-the-fold images where appropriate.
- Avoid unnecessary dependencies.
- Avoid large animation libraries unless justified.
- Use production build for deployment.

Recommended checks:

```text
Lighthouse Performance
Lighthouse Accessibility
Lighthouse Best Practices
Lighthouse SEO
```

---

# 37. Browser Compatibility

Test latest stable versions of:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

Also test Android Chrome and iOS Safari where available.

---

# 38. Security

Frontend security requirements:

- Do not expose secrets.
- Sanitize/validate form data.
- Use HTTPS in production.
- Avoid unsafe HTML injection.
- Do not place private credentials in source code.
- Keep dependencies updated.
- Use environment variables only for public configuration.

If a backend is introduced later, server-side validation becomes mandatory.

---

# 39. Out-of-Scope Features

The following are **not included** in the current approved scope:

- Job marketplace.
- Job search engine.
- Candidate registration.
- Candidate login.
- Employer registration.
- Employer dashboard.
- Candidate dashboard.
- Resume database.
- Job application management.
- Applicant tracking system.
- Admin dashboard.
- Recruitment CRM.
- Interview scheduling system.
- Payment gateway.
- Subscription plans.
- Human-agent live chat platform.
- AI candidate screening.
- Resume analysis.
- Automated job applications.
- AI hiring decisions.
- Notifications system.
- Job posting management.
- Database-driven recruitment management.

Any such feature requires scope approval and may require additional development time/cost.

---

# 40. Client Information Required Before Final Content Integration

The following information must be collected from the client:

## Company

- Company name
- Logo
- Favicon
- Tagline
- Short introduction
- Full About Us content
- Address
- Phone
- Email
- WhatsApp
- Social media links

## Mission & Vision

- Final Mission
- Final Vision
- Core Values, if required
- Philosophy/Goals, if required

## Services

- Exact services
- Description for each service
- Approved icons/images

## Why Choose Us

- 3–6 strengths
- Approved statistics/achievements

## How It Works

- Final step names
- Final descriptions

## Brand

- Brand colors
- Preferred fonts
- Approved images
- Other brand assets

## Legal

- Privacy Policy
- Terms & Conditions
- User Guide, if required
- Cookie Policy, if applicable
- Disclaimer

The source requirements explicitly state that client content, branding assets, and legal approval are the client's responsibility.

---

# 41. Implementation Milestones

## Phase 1 — Project Setup

- [ ] Create React + Vite project.
- [ ] Install Tailwind CSS.
- [ ] Configure ESLint/formatting.
- [ ] Configure project structure.
- [ ] Add base design tokens.
- [ ] Add environment configuration.

## Phase 2 — Layout

- [ ] Header.
- [ ] Mobile navigation.
- [ ] Footer.
- [ ] Global container.
- [ ] Section spacing.
- [ ] Typography.

## Phase 3 — Main Sections

- [ ] Hero.
- [ ] About.
- [ ] Mission & Vision.
- [ ] Services.
- [ ] Why Choose Us.
- [ ] How It Works.
- [ ] CTA.
- [ ] Contact.
- [ ] AI chatbot launcher and chat window.
- [ ] Chatbot quick actions.
- [ ] Mock chatbot response layer.

## Phase 4 — Interactions

- [ ] Smooth scroll.
- [ ] Active navigation.
- [ ] Mobile menu.
- [ ] Hover states.
- [ ] Scroll animations.
- [ ] Contact form validation.
- [ ] WhatsApp enquiry integration if approved.
- [ ] Chatbot open/close interaction.
- [ ] Chatbot keyboard accessibility.
- [ ] Chatbot mobile behavior.

## Phase 5 — SEO

- [ ] Title.
- [ ] Meta description.
- [ ] Canonical URL.
- [ ] Favicon.
- [ ] robots.txt.
- [ ] sitemap.xml.
- [ ] Image alt text.

## Phase 6 — Testing

- [ ] Responsive testing.
- [ ] Browser testing.
- [ ] Accessibility testing.
- [ ] Lighthouse testing.
- [ ] Form testing.
- [ ] Navigation testing.
- [ ] Image optimization.

## Phase 7 — Deployment

- [ ] Docker build.
- [ ] Docker runtime test.
- [ ] GitHub repository.
- [ ] Vercel project.
- [ ] Environment variables.
- [ ] Production deployment.
- [ ] Domain connection.
- [ ] SSL verification.
- [ ] Final client review.

---

# 42. Definition of Done

The project is considered implementation-complete when:

- [ ] All approved sections are implemented.
- [ ] Design follows the approved Workingo UI direction.
- [ ] Desktop layout is complete.
- [ ] Mobile layout is complete.
- [ ] Navigation works.
- [ ] All CTA links work.
- [ ] Contact form validation works.
- [ ] Approved WhatsApp/contact mechanism works.
- [ ] AI chatbot UI works.
- [ ] Chatbot mock/approved AI response mode works.
- [ ] Chatbot does not expose private API credentials.
- [ ] SEO metadata is implemented.
- [ ] Sitemap and robots.txt are available.
- [ ] Favicon is configured.
- [ ] Images are optimized.
- [ ] Accessibility basics are addressed.
- [ ] Cross-browser testing is complete.
- [ ] Production build succeeds.
- [ ] Docker build succeeds.
- [ ] Vercel deployment succeeds.
- [ ] Domain/SSL is verified.
- [ ] Client performs final content/functionality approval.

---

# 43. Commercial Scope Reference

The source requirement document states:

- Development fee: **₹9,000**
- Advance before development: **₹5,000**
- Balance after development/testing: **₹4,000**
- Discount: **₹1,000**
- Domain and hosting are client-paid items.
- Third-party services/subscriptions, business email, paid plugins/APIs and similar external services are client-paid where required.
- Additional features or changes outside the approved scope may require additional charges and development time.

These commercial terms should remain separate from application code and deployment configuration.

---

# 44. Final Implementation Checklist

```text
[ ] Confirm Workingo logo
[ ] Confirm brand colors
[ ] Confirm typography
[ ] Confirm hero content
[ ] Confirm About content
[ ] Confirm Mission
[ ] Confirm Vision
[ ] Confirm Services
[ ] Confirm Why Choose Us
[ ] Confirm How It Works
[ ] Confirm Contact details
[ ] Confirm WhatsApp number
[ ] Confirm social links
[ ] Confirm legal content
[ ] Build React application
[ ] Implement Tailwind design
[ ] Implement responsive navigation
[ ] Implement all sections
[ ] Implement form validation
[ ] Implement SEO
[ ] Optimize assets
[ ] Run Lighthouse
[ ] Run responsive tests
[ ] Build Docker image
[ ] Test Docker container
[ ] Push to GitHub
[ ] Deploy to Vercel
[ ] Configure domain
[ ] Verify HTTPS
[ ] Client review
[ ] Final approval
```

---

# 45. Source of Requirements

This implementation specification is based on the supplied **Single-Page Job Portal Company Website Requirements** document.

The source document defines Workingo's website as a responsive single-page corporate recruitment/job portal website and explicitly states that it is not a full job marketplace or recruitment management system.

The UI direction additionally uses the requested ThemeWagon Inazuma Tailwind page as a visual reference.

---

## Implementation Principle

> **Build Workingo as a polished, fast, responsive corporate recruitment landing page — not as a job-management application.**

The implementation should prioritize:

**Brand → Trust → Services → Process → CTA → Contact**

while keeping the code modular, reusable, SEO-friendly, Docker-compatible, and Vercel-ready.
