import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import Areas from "./components/Areas.tsx";
import Building from "./components/Building.tsx";
import Projects from "./components/Projects.tsx";
import Experience from "./components/Experience.tsx";
import About from "./components/About.tsx";
import WorkWithMe from "./components/WorkWithMe.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Header />
      <main>
        <Hero />
        <Areas />
        <Building />
        <Projects />
        <Experience />
        <About />
        <WorkWithMe />
      </main>
      <Footer />
    </div>
  );
}

export default App;
