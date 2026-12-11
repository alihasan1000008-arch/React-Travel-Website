import Destination from "../Components/Destination";
import Hero from "../Components/Hero";
import Navbar from "../Components/Navbar";
import Trip from "../Components/Trip";
import Footer from "../Components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero 
      cName="hero"
      heroImg="https://plus.unsplash.com/premium_photo-1664361480872-6416aab14696?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      title="Your Journey Your Story"
      text="Chose Your Favourit Destination"
      buttonText="Travel Plan"
      url="/"
      btnClass="Show"
      />
      <Destination/>

      <Trip/>

      <Footer/>
    </>
  );
}

export default Home;