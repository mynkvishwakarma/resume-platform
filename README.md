📄 Resume Platform
A full-stack web application for creating, managing, and downloading professional resumes with version tracking and PDF export capabilities.


🚀 Live Demo (Must be server started locally)


Frontend: http://localhost:3000/


Backend API: http://localhost:5000/


✨ Features


🔐 Core Features


•	Secure Authentication - JWT-based login/signup with email and password


•	Resume Builder - Dynamic form with multiple sections


•	Version Control - Track multiple resume versions with timestamps


•	PDF Export - Download resumes as professionally formatted PDFs


•	Dashboard - Manage all resumes in one place

📋 Resume Sections

•	Personal Details (name, email, phone, address, LinkedIn, summary)

•	Education History (multiple entries with descriptions)

•	Work Experience (multiple entries with job descriptions)

•	Skills List (dynamic skill management)

🎯 Bonus Features

•	AI Suggestions - GPT-powered content improvements (ready for integration)

•	Resume Analytics - Progress tracking and completeness scoring

•	ATS Optimization - Applicant Tracking System compatibility check

•	Responsive Design - Works on desktop, tablet, and mobile



🛠️ Technology Stack

Frontend

•	React 18.2.0 - User interface framework

•	React Router - Navigation and routing

•	Axios - HTTP client for API calls

•	jsPDF + html2canvas - PDF generation

•	CSS3 - Styling and responsive design

Backend

•	Node.js - Runtime environment

•	Express.js - Web framework

•	MongoDB - NoSQL database

•	Mongoose - ODM for MongoDB

•	JWT - JSON Web Tokens for authentication

•	bcryptjs - Password hashing

•	CORS - Cross-origin resource sharing

📦 Installation & Setup

Prerequisites

•	Node.js (v14 or higher)

•	MongoDB (local or Atlas)

•	npm or yarn

1. Clone the Repository

bash

git clone https://github.com/mynkvishwakarma/resume-platform.gitcd resume-platform

2. Backend Setup
   
bash

# Navigate to backend directory

cd backend

# Install dependencies
npm install

# Create environment file
echo JWT_SECRET= your_jwt_secret_here > .env
echo MONGODB_URI=mongodb://localhost:27017/resume-platform >> .env
echo PORT=5000 >> .env

# Generate JWT secret (optional)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Start backend server
npm run dev
3. Frontend Setup
bash
# Navigate to frontend directory (in new terminal)
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm start

4. Database Setup
   
Option A: MongoDB Atlas (Cloud)

1.	Create account at https://www.mongodb.com/atlas
2.	Create a free cluster
3.	Get connection string and update .env file
   
Option B: Local MongoDB
1.	Install MongoDB locally
2.	Start MongoDB service
3.	Use mongodb://localhost:27017/resume-platform
   
🏗️ Project Structure
text

resume-platform/

├── backend/

│   ├── models/

│   │   ├── User.js          # User schema

│   │   └── Resume.js        # Resume schema

│   ├── routes/

│   │   ├── auth.js          # Authentication routes

│   │   └── resumes.js       # Resume CRUD routes

│   ├── middleware/

│   │   └── auth.js          # JWT verification

│   ├── server.js           # Express server setup

│   └── package.json

├── frontend/

│   ├── public/

│   │   ├── index.html

│   │   └── favicon.ico

│   ├── src/

│   │   ├── components/

│   │   │   ├── Login.js

│   │   │   ├── Signup.js

│   │   │   ├── Dashboard.js

│   │   │   ├── ResumeForm.js

│   │   │   ├── ResumeList.js

│   │   │   └── PDFExport.js

│   │   ├── context/

│   │   │   └── AuthContext.js  # Authentication state

│   │   ├── App.js

│   │   ├── index.js

│   │   └── index.css

│   └── package.json

└── README.md



🎮 Usage Guide
1. Registration & Login
•	Navigate to the application
•	Click "Sign up" to create a new account
•	Use email and password for authentication
•	Existing users can click "Login"
2. Creating a Resume
•	After login, click "Create New Resume"
•	Fill in personal details, education, experience, and skills
•	Use "Add Education/Experience" for multiple entries
•	Click "Save Resume" to store your progress
3. Managing Resumes
•	View all resumes in the dashboard
•	Edit existing resumes by clicking "Edit"
•	Download as PDF with "Download PDF" button
•	Delete resumes you no longer need
4. PDF Export
•	Click "Download PDF" on any resume
•	The system generates a professional PDF document
•	PDF includes all sections with proper formatting
🔌 API Endpoints
Authentication
•	POST /api/auth/signup - User registration
•	POST /api/auth/login - User login

Resumes
•	GET /api/resumes - Get all user resumes
•	GET /api/resumes/:id - Get specific resume
•	POST /api/resumes - Create new resume
•	PUT /api/resumes/:id - Update resume
•	DELETE /api/resumes/:id - Delete resume
📸 Screenshots
Login Page








Clean login interface with form validation 
Dashboard







Overview of all resumes with management options
Resume Builder







Dynamic form with multiple sections and real-time editing
PDF Preview







Professional PDF output ready for download
🚀 You can Deploy
Frontend (Netlify/Vercel)
bash
# Build the project
cd frontend
npm run build

# Deploy build folder to your hosting service
Backend (Railway/Render)
1.	Set environment variables in hosting platform
2.	Connect your GitHub repository
3.	Deploy automatically
Environment Variables for Production
env
JWT_SECRET=your_production_jwt_secret
MONGODB_URI=your_production_mongodb_uri
NODE_ENV=production
🐛 Troubleshooting
Common Issues
1.	404 API Errors: Ensure backend is running on port 5000
2.	MongoDB Connection: Check connection string in .env file
3.	JWT Errors: Verify JWT_SECRET is set correctly
4.	CORS Issues: Backend includes CORS configuration
Solutions
bash
# Check if backend is running
curl http://localhost:5000/api/auth/signup

# Check MongoDB connection
mongo "your_connection_string"

# Reset application
# 1. Stop servers (Ctrl+C)
# 2. Delete node_modules and reinstall
# 3. Restart both servers


🤝 Contributing
1.	Fork the repository
2.	Create a feature branch (git checkout -b feature/amazing-feature)
3.	Commit changes (git commit -m 'Add amazing feature')
4.	Push to branch (git push origin feature/amazing-feature)
5.	Open a Pull Request
📝 License
This project is licensed under the MIT License - see the LICENSE.md file for details.
🙏 Acknowledgments
•	React team for the amazing framework
•	MongoDB for the free tier database
•	JWT for authentication solution
•	jsPDF for client-side PDF generation

📞 Support

For support, please open an issue on GitHub or contact:

•	Email: mynkvishwakarma@gmail.com 

•	Contact no.: 7470955491

