export function Progress() {
  const milestones = [
    {
      id: 1,
      year: "2095",
      title: "Pendaratan Pertama & Pendirian Base Camp",
    },
    {
      id: 2,
      year: "2102",
      title: "Keberhasilan Panen Hidroponik Pertama",
    },
    {
      id: 3,
      year: "2110",
      title: "Sistem Oksigen & Atmosfer Buatan",
    },
    {
      id: 4,
      year: "2120",
      title: "Kemerdekaan Air Tanah & Ekstraksi Mineral",
    },
  ];

  return (
    <section
      id="progress"
      className="py-5"
      style={{ backgroundColor: "#151515", color: "#ffffff" }}
    >
      <div className="container py-5 my-4">
        <div className="row mb-5">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <p className="text-secondary mb-1" style={{ fontSize: "0.9rem" }}>
              (02)
            </p>
            <h6 className="fw-normal mb-0">Progress</h6>
          </div>
          <div className="col-lg-8">
            <h2 className="display-6 lh-sm">
              <span className="text-white fw-bold">Pencapaian</span>{" "}
              <span className="text-secondary" style={{ fontWeight: "300" }}>
                adalah jejak langkah yang merefleksikan
              </span>{" "}
              <span className="text-white fw-bold">dedikasi tanpa henti</span>{" "}
              <span className="text-secondary" style={{ fontWeight: "300" }}>
                kami terhadap inovasi dan kelangsungan hidup.
              </span>
            </h2>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-lg-7 pe-lg-5">
            <div className="d-flex flex-column">
              {milestones.map((item, index) => {
                const isActive = index === 0;

                return (
                  <div
                    key={item.id}
                    className={`d-flex align-items-center justify-content-between p-4 ${
                      isActive ? "rounded-4" : "border-bottom border-secondary"
                    }`}
                    style={{
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.08)"
                        : "transparent",
                    }}
                  >
                    <div className="d-flex flex-grow-1 pe-4">
                      <div style={{ minWidth: "100px" }}>
                        <span
                          className={`fs-5 ${isActive ? "text-white" : "text-secondary"}`}
                        >
                          {item.year}
                        </span>
                      </div>
                      <div>
                        <h5
                          className={`mb-0 fw-normal ${isActive ? "text-white" : "text-secondary"}`}
                        >
                          {item.title}
                        </h5>
                      </div>
                    </div>

                    <div
                      className={`rounded-circle d-flex align-items-center justify-content-center ${
                        isActive
                          ? "bg-white text-dark"
                          : "border border-secondary text-secondary"
                      }`}
                      style={{
                        width: "40px",
                        height: "40px",
                        minWidth: "40px",
                      }}
                    >
                      <i
                        className={
                          isActive
                            ? "bi bi-arrow-up-right"
                            : "bi bi-arrow-right"
                        }
                      ></i>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-lg-5 mt-5 mt-lg-0 ps-lg-4">
            <div>
              <img
                src="/mars-landing.jpg"
                alt="Pendaratan Kapsul Alpha"
                className="w-100 rounded-4 mb-4 object-fit-cover"
                style={{ height: "300px", backgroundColor: "#2a2a2a" }}
              />
              <h5 className="fw-bold mb-2">Pendaratan Kapsul Alpha</h5>
              <p className="text-secondary small lh-lg mb-0">
                Misi berawak pertama berhasil mendarat di ekuator Mars,
                mendirikan habitat kubah sementara dan memulai era baru
                peradaban manusia di luar Bumi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
