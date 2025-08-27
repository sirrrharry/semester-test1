import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Productlist from "./Productlist";
import Productdetails from "./Productdetails";
import "./index.css";

const App = () => {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          FakeStore
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<Productlist />} />
           <Route path="/products/:id" element={<Productdetails />} />
      
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
