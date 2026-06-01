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
    id: "8417",
    area: 1140,
    price: 5700,
    pricePerM2: 5,
    mpzp: "Las",
    access: "Nie",
    lat: 49.678444,
    lng: 19.442417,
    image: "/images/8417.jpg",
    description:
      "Spokojnie położona działka o powierzchni 1140 m² w Koszarawie, otoczona lasem i naturą. Idealna dla osób szukających ciszy i kontaktu z przyrodą.",
  },
  {
    id: "1737/5",
    area: 1150,
    price: 28750,
    pricePerM2: 25,
    mpzp: "Rolna",
    access: "Nie, ale blisko",
    lat: 49.654472,
    lng: 19.417806,
    image: "/images/1737-5.jpg",
  },
  {
    id: "1804/2",
    area: 816,
    price: 24480,
    pricePerM2: 30,
    mpzp: "Rolna i las",
    access: "Nie, ale blisko",
    lat: 49.663417,
    lng: 19.394861,
    image: "/images/1804-2.jpg",
  },
  {
    id: "1812/1",
    area: 825,
    price: 37125,
    pricePerM2: 45,
    mpzp: "Rolna",
    access: "Tak",
    lat: 49.6615,
    lng: 19.396167,
    image: "/images/1812-1.jpg",
  },
  {
    id: "1815/3",
    area: 471,
    price: 14130,
    pricePerM2: 30,
    mpzp: "Rolna",
    access: "Nie, ale blisko",
    lat: 49.661583,
    lng: 19.397472,
    image: "/images/1815-3.jpg",
  },
  {
    id: "1815/1",
    area: 606,
    price: 18180,
    pricePerM2: 30,
    mpzp: "Rolna",
    access: "Tak",
    lat: 49.661222,
    lng: 19.397194,
    image: "/images/1815-1.jpg",
  },
  {
    id: "1818/1",
    area: 709,
    price: 14180,
    pricePerM2: 20,
    mpzp: "Rolna",
    access: "Tak",
    lat: 49.660528,
    lng: 19.399972,
    image: "/images/1818-1.jpg",
  },
  {
    id: "1822/2",
    area: 591,
    price: 8865,
    pricePerM2: 15,
    mpzp: "Rolna",
    access: "Tak",
    lat: 49.659528,
    lng: 19.40125,
    image: "/images/1822-2.jpg",
  },
  {
    id: "2995/9",
    area: 1016,
    price: 30480,
    pricePerM2: 30,
    mpzp: "Rolna",
    access: "Nie i daleko",
    lat: 49.654639,
    lng: 19.391528,
    image: "/images/2995-9.jpg",
  },
  {
    id: "2995/6",
    area: 1226,
    price: 18390,
    pricePerM2: 15,
    mpzp: "Rolna i las",
    access: "Nie i daleko",
    lat: 49.655444,
    lng: 19.391028,
    image: "/images/2995-6.jpg",
  },
  {
    id: "1901/3",
    area: 524,
    price: 15720,
    pricePerM2: 30,
    mpzp: "Rola i dr",
    access: "Nie, ale blisko",
    lat: 49.655306,
    lng: 19.412472,
    image: "/images/1901-3.jpg",
  },
  {
    id: "1826/1",
    area: 651,
    price: 9765,
    pricePerM2: 15,
    mpzp: "Rolna",
    access: "Tak",
    lat: 49.659444,
    lng: 19.400722,
    image: "/images/1826-1.jpg",
  },
  {
    id: "1830/2",
    area: 635,
    price: 25400,
    pricePerM2: 40,
    mpzp: "Rolna",
    access: "Nie, ale blisko",
    lat: 49.658444,
    lng: 19.401861,
    image: "/images/1830-2.jpg",
  },
  {
    id: "1837/13",
    area: 415,
    price: 18675,
    pricePerM2: 45,
    mpzp: "Rolna",
    access: "Tak bardzo dobry",
    lat: 49.657833,
    lng: 19.403139,
    image: "/images/1837-13.jpg",
  },
];

function formatPrice(value) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);
}

function getParcelDescription(parcel) {
  if (parcel.description) return parcel.description;

  const accessValue = parcel.access.toLowerCase();
  const hasAccess =
    accessValue.includes("tak") ||
    accessValue.includes("dobry") ||
    accessValue.includes("blisko");

  const accessText = hasAccess
    ? "Dodatkowym atutem jest korzystne położenie i wygodny dostęp do okolicy."
    : "To dobra propozycja dla osób szukających spokojnej lokalizacji blisko natury.";

  return `Działka o powierzchni ${parcel.area} m² położona w miejscowości Koszarawa. Teren oznaczony w MPZP jako ${parcel.mpzp}. ${accessText}`;
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.15 12.8 19.8 19.8 0 0 1 2.08 4.09 2 2 0 0 1 4.06 1.9h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.94a16 16 0 0 0 6.06 6.06l1.58-1.24a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.25L2 6.4V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 8.5V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5l10 6.25L22 8.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.48h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.45ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.83 9.83 0 0 1-1.52-5.26c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.11 1.03 6.98 2.9a9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.88-9.86 9.88Zm5.42-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.27-.47-2.41-1.5-.89-.8-1.49-1.8-1.67-2.1-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.53.08-.8.38-.27.3-1.04 1.01-1.04 2.46 0 1.45 1.06 2.85 1.2 3.05.15.2 2.08 3.18 5.03 4.46.7.3 1.25.48 1.68.62.7.22 1.33.19 1.83.12.56-.08 1.75-.72 1.99-1.42.25-.7.25-1.3.17-1.42-.07-.11-.27-.18-.57-.33Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M12 21s7-5.69 7-11a7 7 0 1 0-14 0c0 5.31 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const heroContactItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#111827",
  textDecoration: "none",
  background: "rgba(255,255,255,0.88)",
  border: "1px solid #e5e7eb",
  borderRadius: "14px",
  padding: "12px 14px",
  fontWeight: 600,
  minWidth: 0,
};

function HeroContactCard() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "380px",
        background: "rgba(255,255,255,0.96)",
        borderRadius: "22px",
        padding: "22px",
        boxShadow: "0 18px 45px rgba(0,0,0,0.16)",
        border: "1px solid rgba(255,255,255,0.65)",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "#166534",
          color: "white",
          padding: "6px 10px",
          borderRadius: "999px",
          fontSize: "12px",
          fontWeight: 700,
          marginBottom: "14px",
        }}
      >
        Szybki kontakt
      </div>

      <h3
        style={{
          margin: "0 0 12px",
          color: "#111827",
          fontSize: "28px",
          lineHeight: 1.15,
        }}
      >
        Zadzwoń lub napisz
      </h3>

      <p
        style={{
          margin: "0 0 18px",
          color: "#4b5563",
          lineHeight: 1.6,
          fontSize: "15px",
        }}
      >
        Chcesz zapytać o konkretną działkę, cenę albo dojazd? Skontaktuj się z nami od razu.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        <a href="tel:+48606719077" style={heroContactItemStyle}>
          <PhoneIcon />
          <span>+48 606 719 077</span>
        </a>

        <a href="mailto:marcel.pieczykolan@icloud.com" style={heroContactItemStyle}>
          <MailIcon />
          <span>marcel.pieczykolan@icloud.com</span>
        </a>

        <div style={heroContactItemStyle}>
          <LocationIcon />
          <span>Koszarawa / Żywiec / Bielsko-Biała</span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
        }}
      >
        <a
          href="tel:+48123123123"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "13px 14px",
            borderRadius: "12px",
            background: "#166534",
            color: "white",
            textDecoration: "none",
            fontWeight: 700,
            boxShadow: "0 12px 24px rgba(22,101,52,0.22)",
          }}
        >
          <PhoneIcon />
          <span>Zadzwoń teraz</span>
        </a>

        <a
          href="https://wa.me/48123123123"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "13px 14px",
            borderRadius: "12px",
            background: "white",
            color: "#166534",
            textDecoration: "none",
            fontWeight: 700,
            border: "1px solid #d1d5db",
          }}
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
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

function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Dziękujemy! Wiadomość została wysłana.");
  };

  return (
    <section
      style={{
        maxWidth: "1280px",
        margin: "70px auto 0",
        padding: "0 20px 80px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 1fr",
          gap: "28px",
          background: "linear-gradient(135deg, #f0fdf4, #ffffff)",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 16px 40px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-block",
              background: "#166534",
              color: "white",
              padding: "7px 12px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Kontakt
          </div>

          <h2
            style={{
              fontSize: "38px",
              lineHeight: 1.15,
              margin: "0 0 16px",
              color: "#111827",
            }}
          >
            Zapytaj o wybraną działkę
          </h2>

          <p
            style={{
              margin: "0 0 26px",
              color: "#4b5563",
              fontSize: "17px",
              lineHeight: 1.7,
              maxWidth: "560px",
            }}
          >
            Masz pytania dotyczące konkretnej parceli, dojazdu, ceny lub chcesz
            umówić oględziny? Skontaktuj się z nami.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "14px",
            }}
          >
            <div
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "18px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ fontSize: "13px", color: "#6b7280" }}>Telefon</div>
              <a
                href="tel:+48123123123"
                style={{
                  textDecoration: "none",
                  color: "#111827",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                +48 606 719 077
              </a>
            </div>

            <div
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "18px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
                gridColumn: "span 2",
              }}
            >
              <div style={{ fontSize: "13px", color: "#6b7280" }}>E-mail</div>
              <a
                href="mailto:marcel.pieczykolan@icloud.com"
                style={{
                  textDecoration: "none",
                  color: "#111827",
                  fontSize: "18px",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  display: "block",
                  width: "100%",
                }}
              >
                marcel.pieczykolan@icloud.com
              </a>
            </div>

            <div
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "18px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ fontSize: "13px", color: "#6b7280" }}>Lokalizacja</div>
              <strong>Koszarawa / Żywiec / Bielsko-Biała</strong>
            </div>

            <div
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "18px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ fontSize: "13px", color: "#6b7280" }}>Godziny</div>
              <strong>Pon. - Sob. 8:00 - 20:00</strong>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            borderRadius: "22px",
            padding: "26px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "28px" }}>Formularz kontaktowy</h3>

          <input
            type="text"
            placeholder="Imię i nazwisko"
            required
            style={inputStyle}
          />

          <input
            type="tel"
            placeholder="Numer telefonu"
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Adres e-mail"
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Numer działki, np. 1837/13"
            style={inputStyle}
          />

          <textarea
            rows="5"
            placeholder="Napisz wiadomość..."
            required
            style={{ ...inputStyle, resize: "vertical" }}
          />

          <button
            type="submit"
            style={{
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "#166534",
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Wyślij wiadomość
          </button>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "12px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  outline: "none",
  background: "white",
  color: "#111827",
};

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
            <div className="logo">dzialki-koszarawy.pl</div>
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

            <p className="detail-text">{getParcelDescription(selected)}</p>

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

        <ContactSection />
      </div>
    );
  }

  return (
    <div className="page">
      <header className="hero">
        <div
          style={{
            width: "100%",
            minHeight: "420px",
            display: "flex",
            alignItems: "center",
            padding: "56px 24px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "1380px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 380px",
              gap: "32px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                maxWidth: "760px",
                color: "white",
                textShadow: "0 2px 14px rgba(0,0,0,0.28)",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "1.4px",
                  opacity: 0.95,
                  marginBottom: "12px",
                  fontWeight: 700,
                }}
              >
                dzialki-koszarawy.pl
              </div>

              <h1
                style={{
                  fontSize: "72px",
                  lineHeight: 1.02,
                  margin: "0 0 18px",
                  color: "white",
                }}
              >
                Działki w Koszarawie
              </h1>

              <p
                style={{
                  maxWidth: "620px",
                  fontSize: "20px",
                  lineHeight: 1.6,
                  margin: 0,
                  color: "white",
                }}
              >
                Oferta sprzedaży działek w Koszarawie. Kliknij wybraną działkę i przejdź do jej szczegółów.
              </p>
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <HeroContactCard />
            </div>
          </div>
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

      <ContactSection />
    </div>
  );
}