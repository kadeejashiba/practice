import React from "react";  
function Header() {
    return (
        <header>
            <h1>My website</h1>
            <nav>
                <a href="#event-details">Event Details</a>
                <a href="schedule">Schedule</a>
                <a href="speakers">Speakers</a>
            </nav>
        </header>
    )
}
export default Header;