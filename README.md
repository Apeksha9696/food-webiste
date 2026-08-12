⚙️ Local Development Setup
Wanna run this locally? Follow these steps exactly.
Prerequisites
Node.js (v16+)
A MongoDB cluster or local instance (mongodb://127.0.0.1:27017)
Firebase Account (Web App Credentials)
Cloudinary Account (API Keys)
1. Clone the Ecosystem
git clone https://github.com/vipulpatial82/Owen-express.git
cd Owen-express
2. Ignite the Backend (Node/Express)
cd backend
npm install
Craft a .env payload in the /backend root:

MONGO_URI=mongodb+srv://<user>:<password>@cluster...
JWT_SECRET=your_hyper_secure_jwt_secret_phrase
PORT=5000

# Cloudinary Edge CDN Keys
CLOUDINARY_CLOUD_NAME=your_cloud_identity
CLOUDINARY_API_KEY=your_issued_api_key
CLOUDINARY_API_SECRET=your_issued_api_secret
Run the server:

npm run dev
3. Ignite the Frontend (React/Vite)
Open a new terminal instance:

cd frontend
npm install
Craft a .env payload in the /frontend root for Firebase routing:

VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
Spin up the Vite compiler:

npm run dev
Navigate to http://localhost:5173.
