import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import MealsSection from "./pages/MealsSection/MealsSection";
import MealDetails from "./pages/MealDetails/MealDetails";
import CategoryMeals from "./components/CategoryMeals/CategoryMeals";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <MealsSection />,
        },
        {
          path: "mealdetails/:id",
          element: <MealDetails />,
        },
        {
          path: "categories/:category",
          element: <CategoryMeals />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
