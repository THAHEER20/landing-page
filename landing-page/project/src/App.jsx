import About from "./components/about";
import Hero from "./components/hero";
import Nav from "./components/nav";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Nav />
      <main className="container">
        <Hero />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
