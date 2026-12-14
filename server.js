import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let donations = [
  {
    id: 1,
    donorName: "GreenLeaf Banquet Hall",
    foodItem: "Veg Biryani & Dal Fry (45 Meals)",
    location: "Dadar West, Mumbai",
    pickupBefore: "10:30 PM",
    status: "Available"
  },
  {
    id: 2,
    donorName: "Campus Mess Canteen",
    foodItem: "Chapati, Paneer Sabzi & Rice (30 Meals)",
    location: "Panvel, Navi Mumbai",
    pickupBefore: "9:45 PM",
    status: "Claimed"
  }
];

app.get("/api/donations", (req, res) => {
  res.json(donations);
});

app.post("/api/donations", (req, res) => {
  const { donorName, foodItem, location, pickupBefore } = req.body;
  if (!donorName || !foodItem || !location || !pickupBefore) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const newDonation = {
    id: Date.now(),
    donorName,
    foodItem,
    location,
    pickupBefore,
    status: "Available"
  };
  donations.unshift(newDonation);
  res.status(201).json(newDonation);
});

app.put("/api/donations/:id/claim", (req, res) => {
  const id = Number(req.params.id);
  const item = donations.find((d) => d.id === id);
  if (!item) return res.status(404).json({ error: "Listing not found" });

  item.status = "Claimed";
  res.json(item);
});

app.listen(PORT, () => {
  console.log(`FoodBridge Backend running on http://localhost:${PORT}`);
});