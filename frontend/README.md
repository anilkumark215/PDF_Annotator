# PDF Annotator Frontend

A modern React frontend for the PDF Annotator application with clean UI using Shadcn/ui components, PDF viewing, and text highlighting capabilities.

## Features

- **User Authentication**: Login and registration forms
- **PDF Library**: Upload and manage PDF files
- **PDF Viewer**: In-browser PDF viewing with zoom and pagination
- **Text Highlighting**: Select and highlight text with persistence
- **Responsive Design**: Clean, modern UI with Tailwind CSS
- **Real-time Updates**: Immediate highlight rendering

## Tech Stack

- **Framework**: React 18 with Vite
- **UI Library**: Shadcn/ui components
- **Styling**: Tailwind CSS
- **PDF Handling**: react-pdf-highlighter
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Context API

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/          # Shadcn/ui components
│   │   └── PrivateRoute.jsx
│   ├── pages/           # Route components
│   │   ├── Login.jsx
│   │   ├── Library.jsx
│   │   └── Viewer.jsx
│   ├── services/        # API communication
│   ├── context/         # React Context providers
│   ├── lib/             # Utility functions
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
└── package.json         # Dependencies and scripts
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Backend server running on http://localhost:5000

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` if needed:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=PDF Annotator
   VITE_APP_VERSION=1.0.0
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## Features Overview

### Authentication
- **Registration**: Create new account with name, email, and password
- **Login**: Authenticate with email and password
- **JWT Tokens**: Automatic token handling and refresh
- **Protected Routes**: Automatic redirection for unauthenticated users

### PDF Library
- **File Upload**: Drag & drop or click to upload PDFs (max 10MB)
- **Library View**: Grid layout showing PDF thumbnails and metadata
- **File Management**: View file size, upload date, and highlight counts
- **Quick Access**: Direct links to open PDFs in viewer

### PDF Viewer
- **In-Browser Viewing**: Full PDF rendering with react-pdf-highlighter
- **Text Selection**: Click and drag to select text
- **Highlighting**: Create persistent highlights with yellow background
- **Navigation**: Back to library, zoom controls
- **Responsive**: Works on desktop and mobile devices

## Component Architecture

### Core Components

- **App.jsx**: Main application with routing setup
- **AuthContext**: Authentication state management
- **PrivateRoute**: Route protection wrapper

### Page Components

- **Login**: Authentication form with toggle between login/register
- **Library**: PDF list with upload functionality
- **Viewer**: PDF viewer with highlighting capabilities

### UI Components (Shadcn)

- **Button**: Various button variants and sizes
- **Card**: Content containers with header, body, footer
- **Input**: Form input fields with validation styles

## Styling and Design

### Tailwind CSS Configuration

- **Design System**: Consistent spacing, colors, and typography
- **Dark Mode Ready**: CSS custom properties for theme switching  
- **Component Variants**: Utility-first styling approach

### Custom CSS

- **PDF Highlighting**: Custom styles for highlight overlays
- **Loading States**: Smooth transitions and loading indicators
- **Responsive Design**: Mobile-first responsive layouts

## API Integration

### Axios Configuration

- **Base URL**: Configurable API endpoint
- **Interceptors**: Automatic JWT token injection
- **Error Handling**: Centralized error processing
- **Timeout**: Request timeout configuration

### API Services

- **authAPI**: User registration, login, profile management  
- **pdfAPI**: File upload, listing, retrieval
- **highlightAPI**: Create and retrieve highlights

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

### Code Organization

- **Separation of Concerns**: Clear separation between UI, logic, and API
- **Component Composition**: Reusable components with proper props
- **Custom Hooks**: Encapsulated stateful logic
- **Error Boundaries**: Graceful error handling

### Adding New Components

1. Create component in appropriate directory
2. Follow existing naming conventions
3. Use TypeScript-style prop documentation
4. Include proper error handling
5. Add responsive design considerations

## Deployment

### Environment Variables

Set these for production:

```env
VITE_API_URL=https://your-api-domain.com/api
VITE_NODE_ENV=production
```

### Build Process

```bash
npm run build
```

Generates optimized static files in `dist/` directory.

### Hosting Options

- **Vercel**: Zero-config deployment
- **Netlify**: Automatic builds from Git
- **AWS S3 + CloudFront**: Static hosting with CDN
- **GitHub Pages**: Free static hosting

## PDF Highlighting Implementation

The application uses `react-pdf-highlighter` for PDF text highlighting:

### Features

- **Text Selection**: Click and drag to select text
- **Highlight Creation**: Automatic highlight creation on selection
- **Persistence**: Highlights saved to backend and restored on reload
- **Visual Feedback**: Hover effects and selection indicators

### Highlight Data Structure

```javascript
{
  selectedText: "Text content",
  highlightAreas: [{ left, top, width, height, pageIndex }],
  selectionData: { startOffset, endOffset, ... },
  color: "#ffff00",
  comment: "Optional comment",
  pageNumber: 1
}
```

## Troubleshooting

### Common Issues

- **PDF Not Loading**: Check backend server and file permissions
- **Highlights Not Saving**: Verify API connectivity and authentication
- **Upload Failing**: Check file size limits and PDF format
- **Styling Issues**: Ensure Tailwind CSS is properly configured

### Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **PDF Support**: Requires browsers with PDF.js support
- **JavaScript**: ES2015+ features required

## Contributing

1. Follow React best practices and hooks patterns
2. Use TypeScript-style prop documentation
3. Maintain consistent code formatting
4. Test across different browsers and devices
5. Update documentation for new features

## License

MIT License - see LICENSE file for details
