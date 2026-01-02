import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";

export default function Layout() {
  return (
    <>
      <main className="grid grid-cols-12">
        <Sidebar styles={"col-span-2 h-screen sticky top-0"} />
        <section className="col-span-10 p-9 bg-offwhite-defult space-y-5">
          <Navbar styles={""} />
          <Outlet />
          <Footer styles={""} />
        </section>
      </main>
    </>
  );
}
