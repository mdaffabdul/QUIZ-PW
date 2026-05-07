export function Hero() {
  return (
    <section
      id="home"
      className="d-flex align-items-center position-relative text-white vh-100 pt-5"
      style={{
        backgroundImage: "url('/banner.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(15, 15, 15, 0.7)" }}
      ></div>

      <div className="container position-relative z-1">
        <div className="row">
          <div className="col-lg-8 col-md-10">
            <h1 className="display-3 fw-normal mb-4 text-uppercase" style={{ letterSpacing: "2px" }}>
              Mewujudkan Kehidupan Berkelanjutan <br />
              <span style={{ color: "#d95c41" }}>Di Planet Merah.</span>
            </h1>
            
            <p className="lead mb-5 fw-light" style={{ maxWidth: "600px" }}>
              Ciptakan rumah baru di bawah kubah yang aman dan modern. Kami menciptakan infrastruktur dan komunitas untuk mendirikan kehidupan permanen yang mandiri di Mars.
            </p>

            <div className="d-flex flex-wrap gap-3 pb-4">
              <button className="btn btn-light text-dark rounded-pill d-flex align-items-center gap-0 p-0 overflow-hidden border-0">
                <span className="px-4 py-2 fw-semibold">Mulai Ekspedisi</span>
                <span
                  className="bg-secondary bg-opacity-25 p-2 rounded-circle d-flex align-items-center justify-content-center"
                  style={{ aspectRatio: "1 / 1" }}
                >
                  <i className="bi bi-rocket-takeoff-fill"></i>
                </span>
              </button>

              <button className="btn btn-outline-light rounded-pill px-4 py-2 d-flex align-items-center gap-2">
                Pelajari Lebih Lanjut <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}