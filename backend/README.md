# Bansal Industries - Backend API

## 🚀 Setup Complete!

### ✅ What's Been Created:

**Server Configuration:**
- ✅ Express server with CORS enabled
- ✅ Firebase Firestore integration
- ✅ Cloudinary image upload
- ✅ RESTful API routes
- ✅ Error handling middleware

**API Endpoints:**

#### Products (`/api/products`)
- `GET /` - Get all products (with category & search filters)
- `GET /:id` - Get single product
- `POST /` - Create new product
- `PUT /:id` - Update product
- `DELETE /:id` - Delete product

#### Inquiries (`/api/inquiries`)
- `GET /` - Get all inquiries (with status filter)
- `GET /:id` - Get single inquiry
- `POST /` - Create new inquiry
- `PUT /:id` - Update inquiry status
- `DELETE /:id` - Delete inquiry

#### Categories (`/api/categories`)
- `GET /` - Get all categories
- `POST /` - Create category
- `PUT /:id` - Update category
- `DELETE /:id` - Delete category

#### Clients (`/api/clients`)
- `GET /` - Get all clients
- `POST /` - Create client
- `PUT /:id` - Update client
- `DELETE /:id` - Delete client

#### Gallery (`/api/gallery`)
- `GET /` - Get all gallery items
- `POST /` - Add gallery item
- `DELETE /:id` - Delete gallery item

#### Upload (`/api/upload`)
- `POST /image` - Upload single image to Cloudinary
- `POST /images` - Upload multiple images
- `DELETE /image/:publicId` - Delete image from Cloudinary

## 📝 Environment Variables

Create a `.env` file with:

```env
PORT=5000
NODE_ENV=development

# Firebase Configuration
FIREBASE_API_KEY=AIzaSyBoo-bOH4cGjLsNj8wgq385xYVihMI4af8
FIREBASE_AUTH_DOMAIN=bansalkaithal-bcf29.firebaseapp.com
FIREBASE_DATABASE_URL=https://bansalkaithal-bcf29-default-rtdb.asia-southeast1.firebasedatabase.app
FIREBASE_PROJECT_ID=bansalkaithal-bcf29
FIREBASE_STORAGE_BUCKET=bansalkaithal-bcf29.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=646865756760
FIREBASE_APP_ID=1:646865756760:web:993c0dec0d04fa0e2a602d
FIREBASE_MEASUREMENT_ID=G-FR0RPTV4HN

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=drcfeoi6p
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
CLOUDINARY_UPLOAD_PRESET=bansal

# Admin Secret
ADMIN_SECRET_KEY=bansal@secret@2025
```

## 🔧 Installation

```bash
cd backend
npm install
```

## 🏃 Running the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server will run on: **http://localhost:5000**

## 📡 Testing the API

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Student Desk",
    "category": "School Furniture",
    "price": "Request Quote",
    "productCode": "SD-001"
  }'
```

### Upload Image
```bash
curl -X POST http://localhost:5000/api/upload/image \
  -F "image=@/path/to/image.jpg"
```

## 🔐 Firebase Setup

**Note:** For Firebase Admin SDK to work properly, you need to:

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save the JSON file as `serviceAccountKey.json` in the `backend/config` folder
4. Update `firebase.js` to use the service account:

```javascript
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: firebaseConfig.databaseURL,
  storageBucket: firebaseConfig.storageBucket
});
```

## ☁️ Cloudinary Setup

1. Get your API Key and Secret from Cloudinary Dashboard
2. Add them to `.env` file
3. The upload preset "bansal" should be created in your Cloudinary account

## 📊 Database Collections

**Firestore Collections:**
- `products` - Product catalog
- `inquiries` - Customer inquiries
- `categories` - Product categories
- `clients` - Client testimonials
- `gallery` - Gallery images

## 🎯 Next Steps

1. **Add Firebase Service Account Key** for production
2. **Add Cloudinary API credentials** for image uploads
3. **Implement authentication middleware** for protected routes
4. **Add rate limiting** for API security
5. **Add logging** with Winston or Morgan
6. **Add validation** with Joi or express-validator
7. **Add tests** with Jest or Mocha

## 🐛 Troubleshooting

**Issue:** Firebase Admin SDK errors
**Solution:** Make sure you have the service account key file

**Issue:** Cloudinary upload fails
**Solution:** Verify API key, secret, and upload preset

**Issue:** CORS errors
**Solution:** Check CORS configuration in `server.js`

## 📚 API Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "count": 10
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

**Backend API is ready to use!** 🎉
