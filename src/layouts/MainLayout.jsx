import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-hidden">
      <Navbar />
      <main className="flex-grow w-full">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;
