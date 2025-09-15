# Rahmat Syifana Jaelani - Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional design with white and red color scheme
- **Responsive**: Fully responsive design that works on all devices
- **TypeScript**: Type-safe development with TypeScript
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **React Router**: Client-side routing for smooth navigation
- **JSON Data**: All portfolio data stored in structured JSON format

## Pages

- **Home**: Overview with technical skills, latest work experience, projects, and honors
- **Work Experience**: Detailed view of professional experience
- **Projects**: Showcase of project work and achievements
- **Honors & Awards**: Recognition and educational background

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- Vite (build tool)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to Vercel
3. Vercel will automatically detect it's a Vite project and configure the build settings
4. Deploy with one click!

### Manual Deployment

You can also deploy using Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
src/
├── components/
│   └── Layout.tsx          # Main layout component with navigation
├── pages/
│   ├── Home.tsx           # Home page
│   ├── WorkExperience.tsx # Work experience page
│   ├── Projects.tsx       # Projects page
│   └── HonorsAwards.tsx   # Honors & awards page
├── data/
│   └── portfolio.json     # Portfolio data
├── types/
│   └── portfolio.ts       # TypeScript type definitions
├── App.tsx               # Main app component with routing
├── main.tsx             # App entry point
└── index.css           # Global styles with Tailwind imports
```

## Customization

To update the portfolio content, edit the `src/data/portfolio.json` file with your information.

## License

This project is open source and available under the [MIT License](LICENSE).
