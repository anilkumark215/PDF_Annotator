# PDF Annotator - Full Stack Application

A complete full-stack web application for uploading, viewing, and annotating PDF documents with persistent text highlights and user authentication.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure registration and login with JWT tokens
- **PDF Upload & Storage**: Upload PDF files (up to 10MB) with local server storage
- **PDF Viewing**: In-browser PDF viewer with zoom and pagination support
- **Text Highlighting**: Select and highlight text across any page in the PDF
- **Highlight Persistence**: All highlights automatically saved and restored
- **User Library**: Personal dashboard showing all uploaded PDFs
- **File Management**: Rename and delete uploaded PDFs

### Technical Highlights
- **Clean Architecture**: Separate frontend and backend with clear API boundaries
- **Modern UI**: Shadcn/ui components with Tailwind CSS for clean, responsive design
- **Secure Backend**: JWT authentication, input validation, and security middleware
- **UUID Tracking**: Each PDF and highlight uniquely identified with UUIDs
- **MongoDB Integration**: Persistent data storage for users, PDFs, and highlights
- **Real-time Updates**: Immediate highlight rendering and persistence

## 🛠 Tech Stack

### Backend (Node.js + Express)
- **Framework**: Express.js 4.x
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) with bcrypt password hashing
- **File Upload**: Multer for PDF file handling
- **Validation**: express-validator for input sanitization
- **Security**: Helmet, CORS, rate limiting

### Frontend (React + Vite)
- **Framework**: React 18 with Vite build tool
- **UI Components**: Shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system
- **PDF Rendering**: react-pdf-highlighter for text selection and highlighting
- **HTTP Client**: Axios with interceptors for API communication
- **Routing**: React Router v6 with protected routes

## 📁 Project Structure

```
pdf-annotator/
│
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── controllers/     # Business logic (auth, pdf, highlight)
│   │   ├── models/          # MongoDB schemas (User, PDF, Highlight)
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Authentication & error handling
│   │   ├── utils/           # Helper functions & validation
│   │   └── server.js        # Application entry point
│   ├── uploads/             # PDF file storage directory
│   ├── .env.example         # Environment variables template
│   ├── package.json         # Dependencies and scripts
│   └── README.md            # Backend documentation
│
└── frontend/                # React + Vite application
    ├── src/
    │   ├── components/      # Reusable UI components
    │   │   └── ui/          # Shadcn/ui components
    │   ├── pages/           # Route components (Login, Library, Viewer)
    │   ├── services/        # API communication layer
    │   ├── context/         # React Context for state management
    │   └── lib/             # Utility functions
    ├── public/              # Static assets
    ├── .env.example         # Environment variables template
    ├── package.json         # Dependencies and scripts
    └── README.md            # Frontend documentation
```

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** 18+ and npm
- **MongoDB** (local installation or cloud connection)

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your settings:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/pdf-annotator
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRE=86400
   MAX_FILE_SIZE=10485760
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

   Backend will run at: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal):
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   ```

   The default configuration should work:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=PDF Annotator
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

   Frontend will run at: `http://localhost:5173`

### First Time Usage

1. **Open your browser** and navigate to `http://localhost:5173`
2. **Register** a new account or login with existing credentials
3. **Upload a PDF** from your local system (max 10MB)
4. **Open the PDF** from your library
5. **Start highlighting** by selecting text with your mouse
6. **View your highlights** - they're automatically saved and will persist across sessions

## 📖 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### PDF Management Endpoints
- `POST /api/pdfs/upload` - Upload PDF file (protected)
- `GET /api/pdfs` - List user's PDFs (protected)
- `GET /api/pdfs/:uuid` - Get specific PDF details (protected)

### Highlight Endpoints
- `POST /api/highlights` - Create new highlight (protected)
- `GET /api/highlights/pdf/:uuid` - Get highlights for PDF (protected)

### Health Check
- `GET /api/health` - Server status

## 🔒 Security Features

- **JWT Authentication**: Stateless token-based authentication
- **Password Hashing**: bcrypt with salt rounds for secure password storage
- **Input Validation**: Comprehensive validation using express-validator
- **File Type Validation**: Only PDF files accepted for upload
- **File Size Limits**: 10MB maximum per PDF file
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Configuration**: Restricted to frontend origin
- **Security Headers**: Helmet middleware for security headers

## 🗄 Database Schema

### Users Collection
- Authentication and user profile information
- Password hashing with bcrypt
- Account status and login tracking

### PDFs Collection
- File metadata with UUID identification
- Owner reference and access control
- File size, upload date, and highlight count tracking

### Highlights Collection
- Text selection data and positioning information
- User and PDF associations
- Comment and color customization
- Soft deletion for data integrity

## 🎨 UI/UX Features

- **Responsive Design**: Works seamlessly on desktop and mobile
- **Clean Interface**: Modern design with Shadcn/ui components
- **Intuitive Navigation**: Clear flow between library and viewer
- **Real-time Feedback**: Immediate visual feedback for user actions
- **Loading States**: Proper loading indicators and error handling
- **Accessible**: Following web accessibility best practices

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev     # Start with nodemon for auto-reload
npm start       # Production start
```

### Frontend Development
```bash
cd frontend
npm run dev     # Start Vite dev server
npm run build   # Create production build
npm run preview # Preview production build
```

## 🚢 Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set secure JWT_SECRET (256-bit random string)
4. Configure FRONTEND_URL for CORS
5. Ensure uploads directory permissions
6. Start with `npm start`

### Frontend Deployment
1. Update `VITE_API_URL` to production backend URL
2. Run `npm run build`
3. Deploy `dist/` directory to static hosting (Vercel, Netlify, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the existing code style and patterns
4. Add proper error handling and validation
5. Test thoroughly across different browsers
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.




