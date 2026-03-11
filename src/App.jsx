import { useMemo, useState } from "react";
import "./App.css";
import {
  MapContainer,
  TileLayer,
  Popup,
  CircleMarker,
  Polygon,
} from "react-leaflet";

const parcels = [
  {
    id: "1901/3",
    area: 268,
    price: 16080,
    pricePerM2: 60,
    mpzp: "Ronla i droga",
    access: "Nie, ale blisko",
    lat: 49.655306,
    lng: 19.412472,
    image: "/images/1901-3.jpg",
  },
  {
  id: "1737/5",
  area: 1169,
  price: 29225,
  pricePerM2: 25,
  mpzp: "Rolna",
  access: "Nie, ale blisko",
  lat: 49.654472,
  lng: 19.417806,
  image: "/images/1737-5.jpg"
},
  {
  id: "1804/2",
  area: 805,
  price: 24150,
  pricePerM2: 30,
  mpzp: "Rolna i las",
  access: "Nie, ale blisko",
  lat: 49.663417,
  lng: 19.394861,
  image: "/images/1804-2.jpg"
},
  {
  id: "1812/1",
  area: 815,
  price: 36675,
  pricePerM2: 45,
  mpzp: "Rolna",
  access: "Tak",
  lat: 49.6615,
  lng: 19.396167,
  image: "/images/1812-1.jpg"
},
  {
  id: "1815/3",
  area: 440,
  price: 13200,
  pricePerM2: 30,
  mpzp: "Rolna",
  access: "Nie, ale blisko",
  lat: 49.661583,
  lng: 19.397472,
  image: "/images/1815-3.jpg"
},
  {
  id: "1815/1",
  area: 610,
  price: 18300,
  pricePerM2: 30,
  mpzp: "Rolna",
  access: "Tak",
  lat: 49.661222,
  lng: 19.397194,
  image: "/images/1815-1.jpg"
},
  {
  id: "1818/1",
  area: 775,
  price: 19375,
  pricePerM2: 20,
  mpzp: "Rolna",
  access: "Tak",
  lat: 49.660528,
  lng: 19.399972,
  image: "/images/1818-1.jpg"
},
  {
  id: "1822/2",
  area: 620,
  price: 9300,
  pricePerM2: 15,
  mpzp: "Rolna",
  access: "Tak",
  lat: 49.659528,
  lng: 19.40125,
  image: "/images/1822-2.jpg"
},
  {
  id: "2995/9",
  area: 724,
  price: 21720,
  pricePerM2: 30,
  mpzp: "Rolna",
  access: "Nie i daleko",
  lat: 49.654639,
  lng: 19.391528,
  image: "/images/2995-9.jpg"
},
  {
  id: "2995/6",
  area: 994,
  price: 14910,
  pricePerM2: 15,
  mpzp: "Rolna i las",
  access: "Nie i daleko",
  lat: 49.655444,
  lng: 19.391028,
  image: "/images/2995-6.jpg"
},
  {
  id: "1826/1",
  area: 1250,
  price: 18750,
  pricePerM2: 15,
  mpzp: "Rolna",
  access: "Tak",
  lat: 49.659444,
  lng: 19.400722,
  image: "/images/1826-1.jpg"
},
  {
  id: "1830/2",
  area: 652,
  price: 26080,
  pricePerM2: 40,
  mpzp: "Rolna",
  access: "Nie, ale blisko",
  lat: 49.658444,
  lng: 19.401861,
  image: "/images/1830-2.jpg"
},
  {
  id: "1837/13",
  area: 635,
  price: 28575,
  pricePerM2: 45,
  mpzp: "Rolna",
  access: "Tak bardzo dobry",
  lat: 49.657833,
  lng: 19.403139,
  image: "/images/1837-13.jpg"
},
  {
  id: "8417",
  area: 1123,
  price: 5615,
  pricePerM2: 5,
  mpzp: "Las",
  access: "nie",
  lat: 49.678444,
  lng: 19.442417,
  image: "/images/8417.jpg"
},
];

function formatPrice(value) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);
}

function ParcelsMap({ items, onSelect }) {
  const center = [49.6615, 19.404];

  const testPolygon = [
    [49.68072, 19.42663],
    [49.6806, 19.42678],
    [49.68045, 19.4267],
    [49.68055, 19.42645],
    [49.68074, 19.4265],
  ];

  return (
    <div
      style={{
        marginTop: "30px",
        marginBottom: "32px",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      }}
    >
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "520px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Polygon
          positions={testPolygon}
          pathOptions={{
            color: "#166534",
            fillColor: "#22c55e",
            fillOpacity: 0.35,
            weight: 3,
          }}
        >
          <Popup>Działka testowa — polygon</Popup>
        </Polygon>

        {items.map((p) => (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={8}
            pathOptions={{
              color: "#166534",
              fillColor: "#22c55e",
              fillOpacity: 0.9,
              weight: 2,
            }}
          >
            <Popup>
              <div style={{ minWidth: "180px" }}>
                <strong>Działka {p.id}</strong>
                <br />
                {p.area} m²
                <br />
                {formatPrice(p.price)}
                <br />
                {p.pricePerM2} zł / m²

                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={() => onSelect(p)}
                    style={{
                      padding: "10px 12px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#166534",
                      color: "white",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Zobacz szczegóły
                  </button>

                  <a
                    href={`https://maps.google.com/?q=${p.lat},${p.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #d1d5db",
                      color: "#111827",
                      textDecoration: "none",
                      textAlign: "center",
                      fontWeight: 600,
                      display: "block",
                      background: "white",
                    }}
                  >
                    Zobacz na mapie
                  </a>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("priceLow");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minArea, setMinArea] = useState("");
  const [maxPricePerM2, setMaxPricePerM2] = useState("");
  const [onlyAccess, setOnlyAccess] = useState(false);

  const filteredAndSortedParcels = useMemo(() => {
    let result = [...parcels];

    result = result.filter((p) => {
      const matchesSearch =
        search === "" || p.id.toLowerCase().includes(search.toLowerCase());

      const matchesMaxPrice = maxPrice === "" || p.price <= Number(maxPrice);
      const matchesMinArea = minArea === "" || p.area >= Number(minArea);
      const matchesMaxPricePerM2 =
        maxPricePerM2 === "" || p.pricePerM2 <= Number(maxPricePerM2);

      const hasAccess =
        p.access.toLowerCase().includes("tak") ||
        p.access.toLowerCase().includes("dojazd") ||
        p.access.toLowerCase().includes("dobry");

      const matchesAccess = !onlyAccess || hasAccess;

      return (
        matchesSearch &&
        matchesMaxPrice &&
        matchesMinArea &&
        matchesMaxPricePerM2 &&
        matchesAccess
      );
    });

    result.sort((a, b) => {
      if (sort === "priceLow") return a.price - b.price;
      if (sort === "priceHigh") return b.price - a.price;
      if (sort === "priceM2Low") return a.pricePerM2 - b.pricePerM2;
      if (sort === "priceM2High") return b.pricePerM2 - a.pricePerM2;
      if (sort === "areaHigh") return b.area - a.area;
      if (sort === "areaLow") return a.area - b.area;
      return 0;
    });

    return result;
  }, [sort, search, maxPrice, minArea, maxPricePerM2, onlyAccess]);

  if (selected) {
    return (
      <div className="page">
        <header className="header">
          <div>
            <div className="logo">dzialkikoszarawy.pl</div>
            <p className="sublogo">Oferta działek na sprzedaż</p>
          </div>

          <button
            className="button button-outline"
            onClick={() => setSelected(null)}
          >
            ← Powrót do listy
          </button>
        </header>

        <main className="detail-page">
          <div className="detail-image-wrap">
            <img
              className="detail-image"
              src={
                selected.image ||
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80"
              }
              alt={`Działka ${selected.id}`}
            />
          </div>

          <div className="detail-content">
            <div className="detail-badge">Działka {selected.id}</div>
            <h1>Działka {selected.id} — Koszarawa</h1>
            <p className="detail-text">
              Atrakcyjna działka położona w Koszarawie. Spokojna okolica, górski
              klimat i dobra propozycja dla osób szukających gruntu inwestycyjnie
              albo rekreacyjnie.
            </p>

            <div className="price-box">
              <div className="price-main">{formatPrice(selected.price)}</div>
              <div className="price-secondary">
                {selected.pricePerM2} zł / m²
              </div>
            </div>

            <div className="info-grid">
              <div className="info-card">
                <span>Powierzchnia</span>
                <strong>{selected.area} m²</strong>
              </div>
              <div className="info-card">
                <span>MPZP</span>
                <strong>{selected.mpzp}</strong>
              </div>
              <div className="info-card">
                <span>Dojazd</span>
                <strong>{selected.access}</strong>
              </div>
              <div className="info-card">
                <span>Cena za m²</span>
                <strong>{selected.pricePerM2} zł</strong>
              </div>
            </div>

            <div style={{ marginTop: "30px" }}>
              <iframe
                width="100%"
                height="420"
                style={{ border: 0, borderRadius: "14px" }}
                loading="lazy"
                allowFullScreen
                src={`https://www.google.com/maps?q=${selected.lat},${selected.lng}&z=15&output=embed`}
                title={`Mapa działki ${selected.id}`}
              ></iframe>

              <a
                href={`https://maps.google.com/?q=${selected.lat},${selected.lng}`}
                target="_blank"
                rel="noreferrer"
                className="button"
                style={{
                  marginTop: "16px",
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                Otwórz w Google Maps
              </a>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-overlay">
          <div className="hero-top">dzialkikoszarawy.pl</div>
          <h1>Działki w Koszarawie</h1>
          <p>
            Oferta sprzedaży działek w Koszarawie. Kliknij wybraną działkę i
            przejdź do jej szczegółów.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Dostępne działki</h2>
            <p>Wybierz parcelę i zobacz szczegóły oferty</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "20px",
            marginBottom: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Szukaj po numerze działki, np. 1837/13"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              width: "320px",
              maxWidth: "100%",
              background: "white",
              color: "#111827",
              outline: "none",
            }}
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              background: "white",
              color: "#111827",
              outline: "none",
            }}
          >
            <option value="priceLow">Cena działki - od najtańszej</option>
            <option value="priceHigh">Cena działki - od najdroższej</option>
            <option value="priceM2Low">Cena za m² - od najtańszej</option>
            <option value="priceM2High">Cena za m² - od najdroższej</option>
            <option value="areaHigh">Powierzchnia - od największej</option>
            <option value="areaLow">Powierzchnia - od najmniejszej</option>
          </select>

          <input
            type="number"
            placeholder="Maks. cena"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              width: "180px",
              background: "white",
              color: "#111827",
              outline: "none",
            }}
          />

          <input
            type="number"
            placeholder="Min. powierzchnia m²"
            value={minArea}
            onChange={(e) => setMinArea(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              width: "200px",
              background: "white",
              color: "#111827",
              outline: "none",
            }}
          />

          <input
            type="number"
            placeholder="Maks. cena za m²"
            value={maxPricePerM2}
            onChange={(e) => setMaxPricePerM2(e.target.value)}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              width: "180px",
              background: "white",
              color: "#111827",
              outline: "none",
            }}
          />

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              background: "white",
              fontSize: "15px",
              color: "#111827",
            }}
          >
            <input
              type="checkbox"
              checked={onlyAccess}
              onChange={(e) => setOnlyAccess(e.target.checked)}
            />
            Tylko działki z dojazdem
          </label>

          <button
            className="button button-outline"
            onClick={() => {
              setSearch("");
              setSort("priceLow");
              setMaxPrice("");
              setMinArea("");
              setMaxPricePerM2("");
              setOnlyAccess(false);
            }}
          >
            Wyczyść
          </button>
        </div>

        <ParcelsMap
          items={filteredAndSortedParcels}
          onSelect={(parcel) => setSelected(parcel)}
        />

        <p style={{ marginBottom: "20px", color: "#6b7280" }}>
          Znaleziono: {filteredAndSortedParcels.length}
        </p>

        <div className="card-grid">
          {filteredAndSortedParcels.map((p) => (
            <div className="parcel-card" key={p.id}>
              <img
                className="parcel-image"
                src={
                  p.image ||
                  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                }
                alt={`Działka ${p.id}`}
              />

              <div className="parcel-body">
                <div className="parcel-tag">Działka {p.id}</div>
                <h3>Koszarawa</h3>
                <p className="parcel-meta">{p.area} m²</p>
                <p className="parcel-price">{formatPrice(p.price)}</p>
                <p className="parcel-price-m2">{p.pricePerM2} zł / m²</p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    marginTop: "12px",
                  }}
                >
                  <button className="button" onClick={() => setSelected(p)}>
                    Zobacz szczegóły
                  </button>

                  <a
                    href={`https://maps.google.com/?q=${p.lat},${p.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-outline"
                    style={{
                      whiteSpace: "nowrap",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    Zobacz na mapie
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}