import React from "react";

export function Navbar() {
  const menu_nav = [
    { id: 1, name: "Home", link: "#home" },
    { id: 2, name: "About Us", link: "#about-us" },
    { id: 3, name: "Catalog", link: "#catalog" },
    { id: 4, name: "Progress", link: "#progress" },
    { id: 5, name: "Contact", link: "#footer" },
  ];

  return (
    <nav className="navbar navbar-expand-lg position-absolute w-100 z-3 bg-transparent pt-2 pb-5">
      <div className="container">
        <div
          className="bg-white text-dark rounded d-flex align-items-center justify-content-center me-2 fw-bold"
          style={{ width: "30px", height: "30px", fontSize: "1.2rem" }}
        >
          M
        </div>
        <a className="navbar-brand fw-bold text-white" href="#">
          MARSCOLONY
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {menu_nav.map((menu, index) => (
              <li className="nav-item" key={index}>
                <a className="nav-link text-white" href={menu.link}>
                  {menu.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}