import { Helmet } from "react-helmet-async";
import { seoData } from "../data/personalData";

import Hero from "../components/sections/Hero";
import Work from "../components/sections/Work";
import About from "../components/sections/About";
import Toolbox from "../components/sections/Toolbox";
import Contact from "../components/sections/Contact";

const LandingPage = () => (
  <>
    <Helmet>
      <title>{seoData.title}</title>
      <meta name="description" content={seoData.description} />
    </Helmet>

    <Hero />
    <Work />
    <About />
    <Toolbox />
    <Contact />
  </>
);

export default LandingPage;
