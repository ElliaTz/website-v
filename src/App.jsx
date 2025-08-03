import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Expertise from "./components/Expertise";
import Portfolio from "./components/Portfolio";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <div>
        <Navbar />
        <div className="px-12">
          <Home />
          <Services />
          <Expertise />
          <Portfolio />
          <AboutUs />
        </div>
        <Contact />
      </div>
    </>
  );
}

export default App;
