import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/Image1.jpeg";

function Events() {
  const events = [
    {
      title: "Alumni Meetup",
      date: "2026-02-10",
      img: "https://images.unsplash.com/photo-1544746278-64e8e7e2176f",
    },
    {
      title: "Web Dev Workshop",
      date: "2026-02-18",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    },
    {
      title: "Networking Night",
      date: "2026-03-05",
      img: "https://images.unsplash.com/photo-1564866657317-13b7f65a7d41",
    },
    {
      title: "Hackathon 2026",
      date: "2026-03-22",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  //const visibleCount = 1; // one event per slide

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 >= events.length ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [events.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= events.length ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? events.length - 1 : prev - 1));
  };

  return (
    <>
      <Navbar />
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "40px 20px",
          color: "#fff",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: "32px", marginBottom: "30px" }}>
          📅 Upcoming Events
        </h2>

        <div
          style={{
            position: "relative",
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Previous button */}
          <button
            onClick={prevSlide}
            style={{
              position: "absolute",
              left: "-50px",
              background: "rgba(0,0,0,0.6)",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            ⬅
          </button>

          {/* Event card */}
          <div
            style={{
              width: "100%",
              maxWidth: "600px",
              borderRadius: "12px",
              overflow: "hidden",
              background: "rgba(0,0,0,0.6)",
              textAlign: "center",
            }}
          >
            <img
              src={events[currentIndex].img}
              alt={events[currentIndex].title}
              style={{ width: "100%", height: "350px", objectFit: "cover" }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ fontSize: "28px", marginBottom: "10px" }}>
                {events[currentIndex].title}
              </h3>
              <p style={{ fontSize: "18px", marginBottom: "15px" }}>
                Date: {events[currentIndex].date}
              </p>
              <button
                style={{
                  padding: "12px 28px",
                  fontSize: "16px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#38bdf8",
                  color: "#000",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onClick={() => alert(`Registered for ${events[currentIndex].title}! 🎉`)}
              >
                Register
              </button>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={nextSlide}
            style={{
              position: "absolute",
              right: "-50px",
              background: "rgba(0,0,0,0.6)",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            ➡
          </button>
        </div>

        {/* Carousel Dots */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {events.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: idx === currentIndex ? "#38bdf8" : "#aaa",
                cursor: "pointer",
                display: "inline-block",
              }}
            ></span>
          ))}
        </div>
      </div>
    </>
  );
}

export default Events;
