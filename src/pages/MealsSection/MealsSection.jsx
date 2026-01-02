import axios from "axios";
import MealCard from "../../components/MealCard/MealCard";
import { useEffect, useState } from "react";

export default function MealsSection({ styles }) {
  const [meals, setMeals] = useState(null);

  async function getAllMeals() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    setMeals(data.meals);
  }

  useEffect(() => {
    getAllMeals();
  }, []);

  return (
    <section
      className={`${styles} grid grid-cols-12 gap-x-11 gap-y-14 py-8 min-h-screen`}
    >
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
    </section>
  );
}
