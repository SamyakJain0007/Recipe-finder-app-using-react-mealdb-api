/* eslint-disable no-unused-vars */
import React from "react";

const RecipeCard = ({ recipe }) => {
  const { strMeal, strMealThumb, strCategory,idMeal } =
    recipe;
  return (
    <div className="mr-10 mb-10 inline-block bg-white rounded-xl shadow-lg overflow-hidden transition transform hover:scale-105 hover:shadow-2xl duration-300 max-w-xs mx-auto">
      <img src={strMealThumb} alt={strMeal} className="height-48 w-full object-cover" />
      <div className="p-4 text-center">
        <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mb-2">{strCategory}</span>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{strMeal}</h3>
        <a className="text-green-500 hover:underline transition duration-300  ease-out text-sm" href={"https://www.themealdb.com/meal/" + idMeal } target="_blank">Ingredients</a>
      </div>
    </div>
  );
};

export default RecipeCard;
