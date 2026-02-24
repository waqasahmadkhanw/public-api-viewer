A modern React application that fetches and displays public API data using **Axios** and **React Hooks (useEffect)**.

This project demonstrates real-world API integration, loading & error handling, and dynamic UI rendering with a professional design.

---

## 📌 Project Overview

The Public API Data Viewer fetches data from a public API and displays it in a responsive card layout.

It focuses on:

- React Hooks (useState, useEffect)
- Axios API integration
- Lifecycle handling
- Loading & error state management
- Clean UI rendering
- Responsive design

---

## 🚀 Features

✅ Fetch data from public API using Axios  
✅ Use useEffect for lifecycle-based API call  
✅ Display fetched data dynamically  
✅ Loading state while fetching data  
✅ Graceful error handling  
✅ Responsive grid layout  
✅ Modern glassmorphism UI design  

---

## 🛠️ Technologies Used

- React JS
- JavaScript (ES6+)
- Axios
- CSS3

---

## 📂 Project Structure

public-api-viewer/
│
├── src/
│   ├── components/
│   │   └── PostCard.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md

---

## 📡 API Used

Public demo API:

https://jsonplaceholder.typicode.com/posts

---

## 🧠 Core Concepts Covered

### 1️⃣ useEffect (Lifecycle Handling)

useEffect runs after the component mounts:

```js
useEffect(() => {
  fetchData();
}, []);

Empty dependency array [] ensures the API call runs only once.

2️⃣ Axios Integration
const response = await axios.get("API_URL");
setData(response.data);

Axios simplifies HTTP requests and handles JSON automatically.

3️⃣ State Management Pattern (Industry Standard)
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

This is the professional pattern used in production applications.

4️⃣ Conditional Rendering
if (loading) return <h2>Loading...</h2>;
if (error) return <h2>{error}</h2>;

Prevents UI crashes and improves user experience.

⚙️ Installation & Setup
1️⃣ Clone Repository

git clone https://github.com/waqasahmadkhanw/public-api-viewer

2️⃣ Navigate to Folder

cd public-api-viewer

3️⃣ Install Dependencies

npm install

4️⃣ Install Axios

npm install axios

5️⃣ Start Development Server

For Vite:
npm run dev

For Create React App:
npm start

🎯 Learning Outcomes

After completing this project, you will understand:

How to integrate APIs using Axios

How useEffect works in React lifecycle

How to manage loading and error states

How to dynamically render data using .map()

How to structure React components properly

How to build a responsive dashboard layout

🚀 Future Improvements

Add search functionality

Add pagination

Create reusable custom hook (useFetch)

Add animated loading spinner

Connect to real backend API

Add filtering & sorting

👨‍💻 Author

Waqas Ahmad Khan
Frontend & Full Stack Learner