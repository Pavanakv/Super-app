import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register.jsx";
import Categories from "./pages/Categories.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Movies from "./pages/Movies.jsx";
import { RequireRegistration, RequireCategories } from "./routes/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <RequireRegistration>
            <Categories />
          </RequireRegistration>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireCategories>
            <Dashboard />
          </RequireCategories>
        }
      />
      <Route
        path="/movies"
        element={
          <RequireCategories>
            <Movies />
          </RequireCategories>
        }
      />
      <Route path="*" element={<Register />} />
    </Routes>
  );
}

export default App;
