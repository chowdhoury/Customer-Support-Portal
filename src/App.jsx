import { useState } from "react";
import "./App.css";
import Hero from "./Components/Hero/Hero";
import Nav from "./Components/Nav/Nav";
import Tickets from "./Components/Tickets/Tickets";
import { toast } from "react-toastify";
import Footer from "./Components/Footer/Footer";

const fetchTickets = async () => {
  const res = await fetch("/tickets.json");
  return res.json();
};
const ticketsData = fetchTickets();

// console.log(ticketsData);


function App() {


  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);


  const handelInProcess = (ticket) => {
    if(inProgress.find(tkt => tkt.id === ticket.id)
    ) {
      toast("Already In-Progress");
      return
    }
    toast("In-Progress");
    setInProgress([...inProgress, ticket]);
  }
  // console.log(inProgress);
  const handelResolved = (inp) => {
    // console.log(inp)
    toast("Resolved")
    setResolved([...resolved, inp])
    setInProgress(inProgress.filter(inps=>inps.id!==inp.id))
  }


  return (
    <>
      <div className="max-w-[1600px] mx-auto">
        <Nav></Nav>
        <Hero resolved={resolved} inProgress={inProgress}></Hero>
        <Tickets
          handelInProcess={handelInProcess}
          ticketsData={ticketsData}
          inProgress={inProgress}
          resolved={resolved}
          handelResolved={handelResolved}
        ></Tickets>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
