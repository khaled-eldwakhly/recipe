import { faUtensils } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

export default function Sidebar({ styles }) {
  return (
    <div className={`${styles} bg-white-defult`}>
      <div className="sidebar-content p-3.5 space-y-5">
        <div className="logo">
          <img src="/logo.png" alt="meals website logo" />
        </div>
        <ul className="font-cursive text-[18px] space-y-5">
          <li>
            <Link
              to={"/"}
              className="w-full text-white font-semibold bg-yellow-defult px-4.5 py-2.5 rounded-xl space-x-1.5 shadow-lg shadow-yellow-defult hover:shadow-none hover:scale-105 duration-200"
            >
              <FontAwesomeIcon icon={faUtensils} />
              <span className="">Meals</span>
            </Link>
          </li>
          <li>
            <Link
              to={"/"}
              className="w-full border border-gray-300 px-4.5 py-2.5 rounded-xl space-x-1.5 hover:scale-105 duration-200 "
            >
              <FontAwesomeIcon icon={faUtensils} />
              <span className="">Ingredients</span>
            </Link>
          </li>
          <li>
            <Link
              to={"/"}
              className="w-full border border-gray-300 px-4.5 py-2.5 rounded-xl space-x-1.5 hover:scale-105 duration-200"
            >
              <FontAwesomeIcon icon={faUtensils} />
              <span className="">Area</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
