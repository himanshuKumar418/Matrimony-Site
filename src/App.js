import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";   

import Navbar from "./components/navbar";

import Home from "./pages/Home";
import Search from "./pages/search";
import Stories from "./pages/stories";
import Membership from "./pages/membership";
import Dashboard from "./pages/Dashboard";

import Login from "./pages/login";
import Register from "./pages/register";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>

      <Navbar isLoggedIn={isLoggedIn} />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/membership" element={<Membership />} />

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route path="/register" element={<Register />} />

        {isLoggedIn && (
          <Route path="/dashboard" element={<Dashboard />} />
        )}

      </Routes>

    </BrowserRouter>
  );
}

export default App;








