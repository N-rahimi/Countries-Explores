# 🌍 Countries Explores

A React application that allows users to explore countries using the REST Countries API. Users can search countries by name, filter them by region, and view information like flag, region, and population.

---

## 🚀 How to Run

1. **Clone the repository**  
   git clone https://github.com/your-username/countries-explorer.git

1. Navigate into the project folder
   
   cd countries-explorer
  
2. Install dependencies
   
   npm install
  
3. Start the development server
   
   npm run dev
  

The application will run at:
http://localhost:5173

---

🌐 API Endpoints Used

· All Countries: https://restcountries.com/v3.1/all
· Search by Name: https://restcountries.com/v3.1/name/{name}
· Filter by Region: https://restcountries.com/v3.1/region/{region}

---

📷 Screenshots

Home Page Results Page
screenshots/home.png screenshots/results.png

⚠️ Note: Placeholder images above. Replace screenshots/home.png and screenshots/results.png with actual screenshots.

---

📦 Project Structure

src/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── FilterBar.jsx
│   ├── CountryCard.jsx
│   └── CountriesList.jsx
├── hooks/
│   └── useCountries.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
screenshots/
├── home.png
└── results.png

---

✅ Assignment Requirements Covered

· Required state variables implemented
· useEffect used correctly with dependency array
· Loading and error handling implemented
· Proper key usage in list rendering
· Safe rendering with optional chaining
· Bonus features implemented
  · Sorting
  · Debounced search
  · Clear filters