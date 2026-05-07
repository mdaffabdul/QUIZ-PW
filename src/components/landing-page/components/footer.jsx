export function Footer() {
  return (
    <footer
      id="footer"
      className="pt-5 pb-4"
      style={{
        backgroundColor: "#1e1e1e",
        color: "#ffffff",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="container pt-4">
        <div className="row mb-5 pb-3">
          <div className="col-lg-8 pe-lg-5 mb-5 mb-lg-0">
            <div className="mb-4">
              <p
                className="text-secondary mb-1"
                style={{ fontSize: "0.85rem" }}
              >
                (03)
              </p>
              <h6 className="fw-normal mb-0">Contact Us</h6>
            </div>

            <h2
              className="display-4 lh-base"
              style={{ fontWeight: "300", letterSpacing: "-1px" }}
            >
              <span className="text-secondary">Mari</span>{" "}
              <span className="text-white fw-bold">wujudkan</span>{" "}
              <span className="text-secondary">masa</span>
              <br />
              <span className="text-secondary">depan</span>
              <span className="d-inline-flex align-items-center mx-2 mx-md-3 align-middle">
                <button
                  className="btn btn-light rounded-pill px-4 py-2 text-dark fw-semibold border-0"
                  style={{ letterSpacing: "0.5px", fontSize: "0.9rem" }}
                >
                  HUBUNGI KAMI
                </button>
                <button
                  className="btn bg-light text-dark rounded-circle d-flex align-items-center justify-content-center ms-n1 ms-md-1"
                  style={{ width: "42px", height: "42px" }}
                >
                  <i className="bi bi-arrow-up-right fs-6"></i>
                </button>
              </span>
              <span className="text-white fw-bold">bersama kami</span>
            </h2>
          </div>

          <div className="col-lg-4 d-flex flex-column justify-content-end align-items-lg-end text-lg-end">
            <p
              className="text-secondary lh-lg mb-0"
              style={{ fontSize: "0.95rem" }}
            >
              M-COLONY HQ, Valles Marineris,
              <br />
              Sektor 4, Planet Mars 56789,
              <br />
              Sistem Tata Surya
              <br />
              +1-MARS-CO (123-4567)
              <br />
              <span className="text-white">
                242310004@student.marscolony.ac.id
              </span>
            </p>
          </div>
        </div>

        <hr className="border-secondary opacity-25 my-4" />

        <div
          className="row align-items-center pt-3 text-secondary"
          style={{ fontSize: "0.9rem" }}
        >
          <div className="col-md-3 mb-3 mb-md-0 d-flex align-items-center">
            <div
              className="bg-white text-dark rounded d-flex align-items-center justify-content-center me-2 fw-bold"
              style={{ width: "30px", height: "30px", fontSize: "1.2rem" }}
            >
              M
            </div>
            <span
              className="text-white fw-bold tracking-wide"
              style={{ letterSpacing: "1px" }}
            >
              MARSCOLONY
            </span>
          </div>

          <div className="col-md-6 mb-3 mb-md-0 d-flex justify-content-md-center gap-3 gap-md-4 flex-wrap">
            <a
              href="#about-us"
              className="text-secondary text-decoration-none hover-white"
            >
              About Us
            </a>
            <a
              href="#progress"
              className="text-secondary text-decoration-none hover-white"
            >
              Project
            </a>
            <a
              href="#services"
              className="text-secondary text-decoration-none hover-white"
            >
              Services
            </a>
            <a
              href="#"
              className="text-secondary text-decoration-none hover-white"
            >
              Terms & Condition
            </a>
          </div>

          <div className="col-md-3 text-md-end">
            © Daluck 2130. All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
