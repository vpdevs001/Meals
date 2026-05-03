import React from "react";

const MealCard = ({ meal }) => {
  return (
    <div className="border rounded-xl shadow-sm p-4 w-64 bg-white hover:shadow-md transition">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h3 className="text-lg font-semibold mt-2">{meal.strMeal}</h3>
      <p className="text-sm text-gray-600">
        <span className="font-medium">Category:</span> {meal.strCategory}
      </p>
      <p className="text-sm text-gray-600">
        <span className="font-medium">Area:</span> {meal.strArea}
      </p>
    </div>
  );
};

export default MealCard;
