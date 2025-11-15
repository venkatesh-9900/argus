import React from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header";
import Footer from "./components/Footer";

// import all standalone pages
import Developer from "./pages/Developer";
import Signup from "./pages/Signup";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Support from "./pages/Support";
import About from "./pages/About";

const pageName = document.body.getAttribute("data-page");

const pages = {
  developer: <Developer />,
  signup: <Signup />,
  privacy: <Privacy />,
  terms: <Terms />,
  support: <Support />,
  about: <About />
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <Header />
    {pages[pageName]}
    <Footer />
  </>
);
