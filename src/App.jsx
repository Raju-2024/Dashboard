import React from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />

      {/* Dashboard Categories */}
      <main className="pt-6">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
