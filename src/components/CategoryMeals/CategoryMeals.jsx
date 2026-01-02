import { useEffect, useState } from "react";
import MealCard from "../MealCard/MealCard";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function CategoryMeals() {
  const { category } = useParams();
  const [meals, setMeals] = useState(null);

  async function getAllCategoriesMeals() {
    const { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    setMeals(data.meals);
  }

  useEffect(() => {
    getAllCategoriesMeals();
  }, [category]);

  return (
    <div className="grid grid-cols-12 gap-x-11 gap-y-14 py-8">
      {meals !== null
        ? meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              id={meal.idMeal}
              name={meal.strMeal}
              area={meal.strArea}
              image={meal.strMealThumb}
            />
          ))
        : ""}
    </div>
  );
}
