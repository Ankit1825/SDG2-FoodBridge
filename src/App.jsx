import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/donations";

export default function App() {
  const [donations, setDonations] = useState([]);
  const [form, setForm] = useState({
    donorName: "",
    foodItem: "",
    location: "",
    pickupBefore: ""
  });

  const fetchDonations = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setDonations(data);
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setForm({ donorName: "", foodItem: "", location: "", pickupBefore: "" });
    fetchDonations();
  };

  const handleClaim = async (id) => {
    await fetch(`${API_URL}/${id}/claim`, { method: "PUT" });
    fetchDonations();
  };

  const availableCount = donations.filter((d) => d.status === "Available").length;
  const claimedCount = donations.filter((d) => d.status === "Claimed").length;

  return (
    <div className="container">
      <header className="header">
        <span className="badge">UN SDG 2: Zero Hunger</span>
        <h1>FoodBridge — Surplus Food Redistribution Platform</h1>
        <p>Connecting restaurants, hostels, and event halls with local shelters in real time.</p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>{donations.length}</h3>
          <p>Total Food Posts</p>
        </div>
        <div className="stat-card green">
          <h3>{availableCount}</h3>
          <p>Available for Pickup</p>
        </div>
        <div className="stat-card blue">
          <h3>{claimedCount}</h3>
          <p>Meals Rescued</p>
        </div>
      </section>

      <main className="grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2>Post Surplus Food</h2>
          <input
            type="text"
            placeholder="Donor / Restaurant / Hostel Name"
            value={form.donorName}
            onChange={(e) => setForm({ ...form, donorName: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Food Details & Quantity (e.g., 40 Meals)"
            value={form.foodItem}
            onChange={(e) => setForm({ ...form, foodItem: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Pickup Address / Area"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Best Before / Pickup Time (e.g., 10:00 PM)"
            value={form.pickupBefore}
            onChange={(e) => setForm({ ...form, pickupBefore: e.target.value })}
            required
          />
          <button type="submit">Publish Food Listing</button>
        </form>

        <div className="listings">
          <h2>Live Surplus Food Feed</h2>
          {donations.map((item) => (
            <div key={item.id} className="card listing-card">
              <div className="listing-top">
                <h3>{item.foodItem}</h3>
                <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
              </div>
              <p><strong>Donor:</strong> {item.donorName}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Pickup Before:</strong> {item.pickupBefore}</p>
              {item.status === "Available" && (
                <button className="claim-btn" onClick={() => handleClaim(item.id)}>
                  Claim Pickup for Shelter
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}