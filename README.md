# Little Lemon — Table Booking Web App

A React-based table reservation application for the fictional **Little Lemon** restaurant in Chicago. Users can browse the landing page and submit a fully validated booking form with accessible feedback and confirmation.

## Features

- Interactive table booking form with controlled React inputs
- Client-side validation (required fields, email format, past dates, time slots, guest limits)
- Clear inline error messages and invalid field highlighting
- Success confirmation with simulated confirmation ID
- Simulated submission failure handling for network errors
- Responsive layout (desktop, tablet, mobile)
- Accessibility: semantic HTML, ARIA attributes, skip link, keyboard focus styles
- Unit tests for validation logic and booking form behavior

## Technologies

- [React](https://react.dev/) 19 (functional components, hooks)
- [Vite](https://vitejs.dev/) — dev server and build tool
- [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react/) — unit tests (Jest-compatible API)
- CSS (Flexbox & Grid)

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

## Setup

1. Clone or download this project and open a terminal in the project folder:

   ```bash
   cd little-lemon-booking
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (typically `http://localhost:5173`) in your browser.

No environment variables are required for local development.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Vite dev server with hot reload |
| `npm run build`   | Production build to `dist/`          |
| `npm run preview` | Preview production build locally     |
| `npm test`        | Run unit tests once                  |
| `npm run test:watch` | Run tests in watch mode           |
| `npm run lint`    | Run ESLint                           |

## Project Structure

```
src/
  components/
    BookingForm.jsx   # Main reservation form and submission flow
    InputField.jsx    # Reusable labeled input wrapper
    Button.jsx        # Styled button component
    Header.jsx
    Hero.jsx
    Footer.jsx
  utils/
    validation.js     # Pure validation helpers
    submitBooking.js  # Simulated API submission
  App.jsx
  App.css
  index.css
```

## Validation Rules

| Field            | Rules                                      |
| ---------------- | ------------------------------------------ |
| Full name        | Required, minimum 2 characters             |
| Email            | Required, valid email format               |
| Contact          | Optional; validated if provided            |
| Date             | Required; cannot be in the past            |
| Time             | Required; 11:00–21:30 (restaurant hours)     |
| Guests           | Required; integer from 1 to 10             |
| Special requests | Optional                                   |

## Testing

Tests cover:

- Form input rendering
- Validation logic (`validation.test.js`)
- Error messages on invalid or empty submission
- Successful submission and confirmation UI
- Simulated submission failure

Run all tests:

```bash
npm test
```

## License

This project was created for educational and capstone evaluation purposes.
