import { useState } from "react";
import "./App.css";
import Hero from "./Components/Hero/Hero";
import Nav from "./Components/Nav/Nav";
import Tickets from "./Components/Tickets/Tickets";
import { toast } from "react-toastify";

const fetchTickets = async () => {
  const res = await fetch("/tickets.json");
  return res.json();
};
const ticketsData = fetchTickets();

function App() {
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);
  const handelInProcess = (ticket) => {
    if(inProgress.find(tkt => tkt.id === ticket.id)
    ) {
      toast("Item Already In-Progress");
      return
    } 
    setInProgress([...inProgress, ticket]);
  }
  // console.log(inProgress);
  const handelResolved = () => {
    
  }
  return (
    <>
      <div className="max-w-[1600px] mx-auto">
        <Nav></Nav>
        <Hero inProgress={inProgress}></Hero>
        <Tickets
          handelInProcess={handelInProcess}
          ticketsData={ticketsData}
          inProgress={inProgress}
          resolved={resolved}
        ></Tickets>
      </div>
    </>
  );
}

export default App;
