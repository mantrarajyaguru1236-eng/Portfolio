import Header from "./components/utils/Header";
import Slider from "./components/utils/Slider";
import Work from "./components/utils/Work";
import ContactNew from "./components/utils/ContactNew";
import Footer from "./components/utils/Footer";

const App = () => {
  return (
    <>
      <Header />
      <section id="home" className="pt-24">
        <Slider />
      </section>
      <Work />
      <ContactNew />
      <Footer />
    </>
  );
};

export default App;
