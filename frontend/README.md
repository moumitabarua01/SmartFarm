# SmartFarm Frontend

A modern React-based frontend application for SmartFarm IoT system.

## Features

- React 18 with Vite for fast development
- React Router for navigation
- Axios for API communication
- React Query for data fetching and caching
- Modern UI/UX design
- Responsive design for mobile and desktop

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## Installation

1. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or using yarn:
   ```bash
   yarn install
   ```

3. **Create environment file** (optional)
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration values.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   Or using yarn:
   ```bash
   yarn dev
   ```

The application will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API services
│   ├── utils/          # Utility functions
│   ├── styles/         # CSS/SCSS files
│   ├── App.jsx         # Main App component
│   └── main.jsx        # Entry point
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env` file in the frontend directory with the following variables:

- `VITE_API_URL`: Backend API URL (default: `http://localhost:8000`)
- `VITE_WS_URL`: WebSocket URL (optional)

## Development

### Adding New Components

Create new components in the `src/components/` directory.

### API Integration

API calls should be made through services in `src/services/` using Axios.

### Styling

You can use CSS modules, styled-components, or any CSS framework of your choice.

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions, please open an issue in the repository.

