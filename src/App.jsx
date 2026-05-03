import React from "react";
import MealList from "./components/MealList.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Meals App</h1>
      <MealList />
    </div>
  );
};

export default App;
