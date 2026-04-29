import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <ContactForm />
    </div>
  );
};

export default Home;
