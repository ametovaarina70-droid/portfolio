import React from "react";

const Header = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="header">
      <h1>My Portfolio</h1>
      <nav>
        <button onClick={() => setCurrentPage("home")}>Home</button>
        <button onClick={() => setCurrentPage("about")}>About</button>
        <button onClick={() => setCurrentPage("projects")}>Projects</button>
        <button onClick={() => setCurrentPage("contact")}>Contact</button>
      </nav>
    </header>
  );
};

export default Header;
