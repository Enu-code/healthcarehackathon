# 🏥 Health Insights Frontend

A clean, non-chatbot UI web app for health insights built with **React (Vite)** + **Tailwind CSS**. The app now uses a full auth flow with a landing page, sign-in page, and authenticated dashboard. Upload lab reports, prescriptions, and skin photos to get instant AI-powered health analysis.

---

## 🎯 Features

- **📋 Lab Report Analyzer** – Upload PDFs/images to identify abnormal values, borderline results, and health suggestions
- **💊 Prescription Decoder** – Extract medicines, dosages, and warnings from prescription images
- **🧴 Skin Analyzer** – Get AI-powered skin condition assessment with care recommendations
- **📊 Health Summary** – View overall health score and key health issues
- **🏠 Landing Page** – Marketing-style entry screen with a clear Get Started flow
- **🔐 Sign In / Sign Up** – Full-page auth form with validation
- **🏠 Dashboard** – Central hub with quick access to all features
- **💾 Prescription History** – Keeps uploaded prescriptions in memory and opens a detail modal
- **🔒 Premium UI** – Non-functional premium section for future expansion

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   cd healthcarehackathon
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
  The app will automatically open at `http://localhost:5173`

### App Flow

1. Start on the landing page
2. Click **Get Started** to open the sign-in page
3. Sign in or create an account to enter the dashboard
4. Use the dashboard to navigate to reports, prescriptions, skin analysis, and the health summary
5. Prescription uploads are stored in memory and shown in the prescription history list

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```
healthcarehackathon/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx           # Public landing page
│   │   ├── SignInPage.jsx            # Full-page authentication form
│   │   ├── DashboardPage.jsx         # Authenticated dashboard and feature launcher
│   │   ├── ReportAnalyzerPage.jsx     # Lab report analysis
│   │   ├── PrescriptionDecoderPage.jsx # Prescription analysis
│   │   ├── SkinAnalyzerPage.jsx       # Skin analysis
│   │   └── HealthSummaryPage.jsx      # Overall health summary
│   ├── components/
│   │   ├── UploadSection.jsx          # Drag-drop file upload
│   │   ├── ResultCard.jsx             # Reusable result display
│   │   ├── MedicineCard.jsx           # Medicine information card
│   │   └── SkinResultCard.jsx         # Skin analysis results
│   ├── services/
│   │   └── apiClient.js               # Mock API functions
│   ├── App.jsx                        # Main app & routing
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Tailwind styles
├── index.html                          # HTML entry point
├── vite.config.js                      # Vite configuration
├── tailwind.config.js                  # Tailwind CSS config
├── postcss.config.js                   # PostCSS config
├── package.json                        # Dependencies & scripts
└── README.md                           # This file
```

---

## 🧩 Components

### `UploadSection`
Reusable file upload component with drag-and-drop support.
```jsx
<UploadSection 
  onFileSelected={handleFile} 
  acceptedTypes="image/*,.pdf" 
/>
```

### `ResultCard`
Display analysis results with color-coded status (green/yellow/red).
```jsx
<ResultCard
  title="Abnormal Values"
  icon="🔴"
  items={["Low Hemoglobin"]}
  color="red"
  type="list"
/>
```

### `MedicineCard`
Display medicine information with warnings.
```jsx
<MedicineCard
  name="Paracetamol"
  purpose="Fever reduction"
  dosage="Twice daily"
  warning="Do not exceed 4 tablets"
/>
```

### `SkinResultCard`
Comprehensive skin analysis display with severity levels.

---

## 🔌 Mock API Contracts

All API calls are currently mocked in `src/services/apiClient.js`. The backend will match these exact data shapes later.

### Lab Report Response
```json
{
  "urgency": "High",
  "abnormal": ["Low Hemoglobin"],
  "borderline": ["Vitamin D"],
  "normal": ["WBC"],
  "explanation": "Your hemoglobin is below normal...",
  "suggestions": ["Increase iron intake"]
}
```

### Prescription Response
```json
{
  "medicines": [
    {
      "name": "Paracetamol",
      "purpose": "Fever reduction",
      "dosage": "Twice daily",
      "warning": "Do not exceed 4 tablets"
    }
  ],
  "urgency": "Low"
}
```

### Skin Analysis Response
```json
{
  "condition": "Acne (possible)",
  "severity": "Moderate",
  "attention": "Monitor",
  "suggestions": ["Keep skin clean"],
  "urgency": "Medium"
}
```

---

## 🎨 Design System

### Color Coding
- 🟢 **Green** – Normal / Safe / Low Urgency
- 🟡 **Yellow** – Borderline / Caution / Medium Urgency
- 🔴 **Red** – Abnormal / Alert / High Urgency
- 🔵 **Blue** – Info / Neutral

### UI Components
- Card-based layout with consistent spacing
- Responsive design (mobile-first)
- Tailwind CSS utility classes
- Smooth transitions and hover effects

---

## 🔄 Navigation

The app uses simple state-based routing (no React Router yet). Pages are controlled via the `appState` and `currentPage` state in `App.jsx`.

**Available Routes:**
- `/` → Landing page
- `signin` → Sign in / sign up page
- `dashboard` → Authenticated dashboard
- `report` → Lab Report Analyzer
- `prescription` → Prescription Decoder
- `skin` → Skin Analyzer
- `summary` → Health Summary

---

## 📦 Dependencies

- **React** 18.2.0 – UI library
- **Tailwind CSS** 3.3.5 – Utility-first CSS framework
- **Vite** 5.0.2 – Build tool and dev server
- **Autoprefixer** 10.4.16 – CSS vendor prefixes
- **PostCSS** 8.4.31 – CSS processing

---

## 🛠️ Development

### Available Scripts

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Key Features Implemented
✅ Landing page, sign-in page, and authenticated dashboard  
✅ 5 main feature pages with full UI  
✅ Reusable components  
✅ Mock API functions  
✅ Responsive design  
✅ Color-coded status indicators  
✅ Drag-and-drop file upload  
✅ Image preview  
✅ Smooth animations and transitions  
✅ In-memory prescription history with modal details view  
✅ Premium UI placeholder  
✅ Navigation header and footer  

---

## 🔮 Next Steps (Backend Integration)

1. Replace mock functions in `apiClient.js` with real API calls
2. Add actual file upload handling (multipart/form-data)
3. Implement proper error handling and retry logic
4. Add loading states and error boundaries
5. Connect to real backend endpoints
6. Persist authentication and prescription history
7. Implement data caching and state management (Redux/Zustand)

---

## 🚨 Important Notes

- This is a **frontend-only** implementation
- Mock data is returned with a 1.5-second delay to simulate API calls
- No backend integration yet – all data is hardcoded
- Premium features are UI-only and non-functional
- Images are previewed locally; no actual upload occurs

---

## 📄 License

This project is part of the Healthcare Hackathon. All rights reserved.

---

## 💡 Tips for Customization

1. **Change colors**: Edit `tailwind.config.js` to customize the theme
2. **Add real API**: Replace mock functions in `apiClient.js`
3. **Add auth**: Implement login/signup pages
4. **Add routing**: Install React Router for URL-based navigation
5. **Add state management**: Use Zustand or Redux for complex state

---

## 📞 Support

For questions or issues, please contact the development team.

Happy coding! 🚀
