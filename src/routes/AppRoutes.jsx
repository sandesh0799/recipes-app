import { Route, Routes } from "react-router-dom";
import RecipeFinder from "../components/recipe-finder/RecipeFinder";
import About from "../pages/About";
import Contact from "../pages/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<RecipeFinder />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default AppRoutes;
