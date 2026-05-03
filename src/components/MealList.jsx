import React, { useEffect, useState } from "react";
import { fetchMeals } from "../services/api.js";
import MealCard from "./MealCard.jsx";

const MealList = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const loadMeals = async () => {
      const data = await fetchMeals();
      setMeals(data);
    };
    loadMeals();
  }, []);

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {meals.map((meal, index) => (
        <MealCard key={index} meal={meal} />
      ))}
    </div>
  );
};

export default MealList;
