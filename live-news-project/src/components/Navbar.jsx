import React from "react";

function Navbar(props) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        <a className="navbar-brand" href="#">
          Live News
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <a
                className="nav-link active"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  props.changeCategory("general");
                }}
              >
                Home
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  props.changeCategory("general");
                }}
              >
                Latest News
              </a>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </a>

              <ul className="dropdown-menu">

                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      props.changeCategory("technology");
                    }}
                  >
                    Technology
                  </a>
                </li>

                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      props.changeCategory("sports");
                    }}
                  >
                    Sports
                  </a>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      props.changeCategory("business");
                    }}
                  >
                    Business
                  </a>
                </li>

                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      props.changeCategory("entertainment");
                    }}
                  >
                    Entertainment
                  </a>
                </li>

              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                About
              </a>
            </li>

          </ul>
<form
  className="d-flex"
  role="search"
  onSubmit={props.handleSearch}
>
  <input
    className="form-control me-2"
    type="search"
    placeholder="Search News"
    aria-label="Search"
    value={props.searchQuery}
    onChange={props.handleSearchInput}
  />

  <button
    className="btn btn-outline-success"
    type="submit"
  >
    Search
  </button>
</form>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;