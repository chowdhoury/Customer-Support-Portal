import "./App.css";
import Hero from "./Components/Hero/Hero";
import Nav from "./Components/Nav/Nav";
import Tickets from "./Components/Tickets/Tickets";

const fetchTickets = async () => {
  const res = await fetch("/tickets.json");
  return res.json();
};
const ticketsData = fetchTickets();

function App() {
  return (
    <>
      <div className="max-w-[1600px] mx-auto">
        <Nav></Nav>
        <Hero></Hero>
        <Tickets ticketsData={ticketsData}></Tickets>
      </div>
    </>
  );
}

export default App;
