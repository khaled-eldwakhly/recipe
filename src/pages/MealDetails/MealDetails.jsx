import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faEarthAmericas } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MealDetails({ styles }) {
  const { id } = useParams();

  const [meal, setMeal] = useState(null);
  const mealIngredients = {
    ingredients: [],
    measures: [],
  };

  async function getMealDetails(id) {
    const { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    setMeal(data.meals[0]);
  }

  useEffect(() => {
    getMealDetails(id);
  }, []);

  return (
    <>
      <section className={`${styles} text-black min-h-screen`}>
        {meal !== null ? (
          <div className="mt-5 grid grid-cols-12 gap-4 py-9 font-cursive">
            <div className="image-box size-94 col-span-4">
              <h2 className="font-pacifico font-bold text-5xl">
                {meal.strMeal}
              </h2>
              <img src={meal.strMealThumb} alt="" className="rounded-3xl" />
              <div className="btns mt-6.5 font-cursive flex justify-center gap-4">
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  className="text-white px-4 py-2 rounded-xl bg-red-600 cursor-pointer space-x-2.5"
                >
                  <FontAwesomeIcon icon={faYoutube} />
                  <span>youtube</span>
                </a>
                <button className="text-white px-4 py-2 rounded-xl bg-emerald-500 cursor-pointer space-x-2.5">
                  <FontAwesomeIcon icon={faEarthAmericas} />
                  <span>source</span>
                </button>
              </div>
            </div>

            <div className="meal-description col-span-4">
              <p>{meal.strInstructions}</p>
            </div>

            <div className="meal-ingredients bg-white rounded-2xl p-5 h-fit col-span-4">
              <h3 className="font-semibold text-2xl relative after:absolute after:left-0 after:-bottom-2.5 after:bg-gray-300 after:h-1 after:w-full ">
                Ingredients
              </h3>

              <ul className="mt-7 flex flex-col gap-5">
                <li className="flex justify-between relative after:absolute after:left-0 after:-bottom-2 after:bg-gray-300 after:h-[1.5px] after:w-full">
                  <span className="">Sugar:</span>
                  <span className="">100g</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <p className="text-5xl text-black">Loading</p>
        )}
      </section>
    </>
  );
}
