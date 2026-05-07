export function About() {
  return (
    <section 
      id="about-us" 
      className="py-5" 
      style={{ backgroundColor: "#151515", color: "#ffffff" }}
    >
      <div className="container py-5 my-4">
        <div className="row">
          
          <div className="col-lg-4 d-flex flex-column justify-content-between mb-5 mb-lg-0">
            <div>
              <p className="text-secondary mb-1" style={{ fontSize: "0.9rem" }}>(01)</p>
              <h6 className="fw-normal mb-0">Tentang Kami</h6>
            </div>
            
            <p className="text-secondary small mt-5 mt-lg-0 pe-lg-4 lh-lg" style={{ maxWidth: "300px" }}>
              Kami dengan penuh dedikasi membangun infrastruktur masa depan, merangkai inovasi teknologi dengan esensi kelangsungan hidup manusia untuk menciptakan peradaban baru di Planet Merah.
            </p>
          </div>

          <div className="col-lg-8 ps-lg-5">
            
            <div 
              className="p-4 p-md-5 rounded-4" 
              style={{ 
                backgroundColor: "#B34A2E",
              }}
            >
              <h2 className="display-5 lh-sm mb-5">
                <span className="text-white fw-bold">Kolonisasi</span>{" "}
                <span style={{ color: "rgba(30, 30, 30, 0.7)", fontWeight: "300" }}>didorong oleh visi yang mendalam untuk</span>{" "}
                <span className="text-white fw-bold">memperluas batasan kehidupan manusia</span>{" "}
                <span style={{ color: "rgba(30, 30, 30, 0.7)", fontWeight: "300" }}>dengan inovasi dan keberanian nyata.</span>
              </h2>

              <div className="d-flex align-items-center">
                <button 
                  className="btn rounded-pill px-4 py-2 text-dark" 
                  style={{ 
                    letterSpacing: "1px", 
                    fontSize: "0.85rem",
                    borderWidth: "1px",
                    borderColor: "#212529",
                    backgroundColor: "transparent"
                  }}
                >
                  PELAJARI LEBIH LANJUT
                </button>
                
                <button 
                  className="btn bg-dark text-white rounded-circle d-flex align-items-center justify-content-center ms-2" 
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-arrow-up-right fs-5"></i>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}