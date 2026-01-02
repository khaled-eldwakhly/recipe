import { faEarthAmericas } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";

export default function MealCard({ id, name, area, image }) {
  const navigate = useNavigate();
  return (
    <div className="meal-card bg-white-defult col-span-3 rounded-4xl shadow-lg group flex flex-col hover:scale-105 duration-200">
      <div className="meal-image size-45 mx-auto -translate-y-2/10 group-hover:rotate-360 duration-500">
        <img src={image} alt="" className="rounded-circle shadow-2xl" />
      </div>
      <div className="meal-info text-center font-semibold font-cursive">
        <h3 className="text-2xl">{name}</h3>
        <h3 className="text-emerald-600 font-normal">
          <FontAwesomeIcon icon={faEarthAmericas} />
          {area}
        </h3>
        <button
          className="text-white bg-emerald-500 mt-2 mb-5 rounded-full px-6 py-2 cursor-pointer"
          onClick={() => navigate(`/mealdetails/${id}`)}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
