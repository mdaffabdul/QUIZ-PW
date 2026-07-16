"use client";

import React, { useState, useEffect } from "react";

export function Catalog() {
  const [housingData, setHousingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/hunian")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Gagal mengambil data dari server API.");
        }
        return res.json();
      })
      .then((resJson) => {
        if (resJson.success) {
          setHousingData(resJson.data);
        } else {
          throw new Error(resJson.message || "Gagal mengambil data.");
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Format currency helper
  const formatHarga = (harga) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(harga);
  };

  return (
    <section
      id="catalog"
      className="py-5"
      style={{ backgroundColor: "#111111", color: "#ffffff" }}
    >
      <div className="container py-5 my-4">
        {/* Title Section */}
        <div className="row mb-5">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <p className="text-secondary mb-1" style={{ fontSize: "0.9rem" }}>
              (03)
            </p>
            <h6 className="fw-normal mb-0 text-uppercase" style={{ letterSpacing: "1px" }}>
              Katalog Hunian
            </h6>
          </div>
          <div className="col-lg-8">
            <h2 className="display-6 lh-sm">
              <span className="text-white fw-bold">Pilihan Terbaik</span>{" "}
              <span className="text-secondary" style={{ fontWeight: "300" }}>
                untuk masa depan kolonisasi Anda. Kubah modern yang dirancang untuk
              </span>{" "}
              <span className="text-white fw-bold">keamanan & kenyamanan</span>{" "}
              <span className="text-secondary" style={{ fontWeight: "300" }}>
                di Planet Merah.
              </span>
            </h2>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status" style={{ width: "3rem", height: "3rem" }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-secondary">Menghubungkan ke Pusat Data Mars...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="alert alert-danger border-0 rounded-4 p-4 text-center mx-auto" style={{ backgroundColor: "#2d1313", color: "#f87171", maxWidth: "600px" }}>
            <i className="bi bi-exclamation-octagon-fill fs-1 d-block mb-3"></i>
            <h5 className="fw-bold mb-2">Gangguan Transmisi Data</h5>
            <p className="mb-0 small">{error}</p>
            <button
              onClick={() => {
                setLoading(true);
                setError(null);
                // Trigger reload
                window.location.reload();
              }}
              className="btn btn-outline-danger btn-sm mt-3 px-4 rounded-pill"
            >
              Coba Hubungkan Kembali
            </button>
          </div>
        )}

        {/* Data Cards Grid */}
        {!loading && !error && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mt-2">
            {housingData.map((item) => (
              <div className="col" key={item.id}>
                <div
                  className="card h-100 border-0 rounded-4 overflow-hidden"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    transition: "transform 0.3s ease, border-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.borderColor = "#d95c41";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
                  }}
                >
                  {/* Image Container */}
                  <div className="position-relative" style={{ height: "200px", backgroundColor: "#222" }}>
                    <img
                      src={item.url_gambar}
                      alt={item.nama_hunian}
                      className="w-100 h-100 object-fit-cover"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1612892483236-42d68a57623d?q=80&w=600&auto=format&fit=crop";
                      }}
                    />
                    <span
                      className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill text-dark fw-bold text-uppercase"
                      style={{
                        backgroundColor: "#d95c41",
                        fontSize: "0.75rem",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {item.kategori}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="card-body d-flex flex-column p-4">
                    <h5 className="card-title text-white fw-bold mb-2">{item.nama_hunian}</h5>
                    <p className="card-text text-secondary small lh-base mb-4" style={{ flexGrow: 1 }}>
                      {item.deskripsi || "Tidak ada deskripsi tersedia untuk hunian ini."}
                    </p>

                    <div className="border-top border-secondary border-opacity-25 pt-3 mt-auto">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-secondary small">Kapasitas:</span>
                        <span className="text-white fw-semibold small">
                          <i className="bi bi-people-fill me-1" style={{ color: "#d95c41" }}></i>
                          {item.kapasitas}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-secondary small">Investasi:</span>
                        <span className="text-white fw-bold" style={{ color: "#d95c41" }}>
                          {formatHarga(item.harga)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
