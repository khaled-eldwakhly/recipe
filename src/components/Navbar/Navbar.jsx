import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar({ styles }) {
  const [categories, setCategories] = useState(null);

  async function getCategories() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    setCategories(data.categories);
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <nav className={`${styles}`}>
      <h2 className="pb-3 bg-linear-to-r from-[#F29724] to-red-700 bg-clip-text text-transparent text-4xl font-bold font-pacifico">
        Learn, Cook, Eat Your Food
      </h2>

      <ul className="font-cursive flex flex-wrap gap-4.5">
        {categories !== null ? (
          categories.map((cat) => (
            <li key={cat.idCategory}>
              <NavLink
                to={`categories/${cat.strCategory}`}
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "text-white bg-black"
                      : "text-gray-500 border hover:bg-white"
                  } 
          border border-gray-400 py-2 px-3 rounded-full shadow hover:scale-103 hover:shadow-lg duration-200`
                }
              >
                {cat.strCategory}
              </NavLink>
            </li>
          ))
        ) : (
          <p>Loading</p>
        )}
      </ul>
    </nav>
  );
}
