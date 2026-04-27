import Navbar from "./components/Navbar";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar logo="MySite" link1="Home" link2="Services" link3="Contact" />

      <div className="flex flex-col sm:flex-row gap-6 p-6 justify-center flex-1">
        <Card
          image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600"
          title="Mountain Adventure"
          description="Explore beautiful mountains and enjoy nature like never before."
          subText="Best for travel lovers"
          buttonText="Explore"
        />

        <Card
          image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
          title="Wildlife Safari"
          description="Discover amazing wildlife photography and real jungle experience."
          subText="Nature & animals collection"
          buttonText="View More"
        />
      </div>

      <Footer rollNo="Talha_270015" />
    </div>
  );
}

export default App;
