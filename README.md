# InvoiceFlow – AI-Powered Finance Workspace

InvoiceFlow is a modern B2B SaaS landing page built with React.js and plain CSS. It introduces an invoice management platform designed to help businesses manage invoices, track payments, automate follow-ups, and monitor their finances.

## Live Project

- Live Website: https://invoice-flow-olive-five.vercel.app/
- GitHub Repository: https://github.com/shaikayazhussain9121682625/InvoiceFlow

## Features

### Landing Page
- Modern, responsive SaaS landing page.
- Sticky navigation bar with mobile hamburger menu.
- Hero section with product introduction and dashboard preview.
- Feature cards explaining the product.
- Responsive layout for desktop, tablet, and mobile.

### Pricing
- Starter, Pro, and Enterprise plans.
- Monthly and yearly billing options.
- Yearly pricing discount.
- Highlighted Pro plan.

### FAQ
- Interactive accordion.
- Only one question opens at a time.
- Keyboard accessible.

### Request Demo
- Collects name, work email, company name, and team size.
- Inline form validation.
- EmailJS integration sends submitted details to the owner's email.
- Tested successfully with a real demo submission.

### Interactive Dashboard
- Overview of sample business revenue.
- Invoice management interface.
- Customer information.
- Analytics and invoice status.
- Create invoice interface.
- Sample data stored locally in the browser.

### Additional Features
- Basic support chatbot.
- Responsive dashboard layout.
- Smooth scrolling and visual transitions.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | UI development |
| JavaScript | Application functionality |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Page navigation |
| EmailJS | Demo request email delivery |
| Lucide React | Icons |
| Vite | Development server and build tool |
| Git and GitHub | Version control |
| Vercel | Deployment |

## Project Structure

```text
InvoiceFlow/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── Pricing.jsx
│   │   ├── FAQ.jsx
│   │   ├── DemoForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Chatbot.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites

- Node.js (22 LTS recommended)
- npm
- Git
- VS Code

### 1. Clone the repository

```bash
git clone https://github.com/shaikayazhussain9121682625/InvoiceFlow.git
```

### 2. Open the project folder

```bash
cd InvoiceFlow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure EmailJS

Create a `.env` file in the project root and add your own EmailJS configuration:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the placeholder values with your EmailJS project details.

For deployment, add the same environment variable names and values in your Vercel project settings.

Never commit your `.env` file or private credentials to GitHub. Vite variables prefixed with `VITE_` are exposed in the browser, so only use the EmailJS public key here.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

http://localhost:5173/

### 6. Create a production build

```bash
npm run build
```

## Email Delivery Workflow

1. A visitor opens the Request Demo form.
2. The visitor enters their details.
3. React validates the form.
4. EmailJS sends the submitted information to the configured owner email.
5. The owner receives the demo request by email.

## Deployment

The project is deployed using Vercel.

Deployment workflow:

1. Push project code to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the EmailJS environment variables.
4. Deploy the project.
5. Vercel builds and hosts the website.

## Important Note

This is a frontend demonstration project. The dashboard uses sample data and browser local storage. It is not connected to a production backend, live payment gateway, or real accounting database.

## Author

**Ayaz Hussain**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/shaikayazhussain9121682625

---

Thank you for checking out InvoiceFlow!
