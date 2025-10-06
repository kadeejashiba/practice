import React from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CallToAction from "./components/CallToAction.jsx";
import Speakers from "./components/Speakers.jsx";
import EventDetails from "./components/EventDetails.jsx";
import Schedule from "./components/Schedule.jsx";

function App() {
    return (
        <div>
            <Header />
            
                <EventDetails />
                <Schedule />
                <Speakers />
                <CallToAction />
    
            <Footer />
        </div>
    );
}

export default App;

