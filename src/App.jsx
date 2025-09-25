import "./App.css";
import Hero from "./Components/Hero/Hero";
import Nav from "./Components/Nav/Nav";

function App() {
  return (
    <>
      <div className="max-w-[1600px] mx-auto">
        <Nav></Nav>
        <Hero></Hero>
      </div>
    </>
  );
}

export default App;
