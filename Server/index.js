const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// connect to MongoDB
const client = new MongoClient(process.env.MONGODB_URI, {
  serverApi: ServerApiVersion.v1,
});

async function run() {
  try {
   
    console.log("✅ MongoDB connected");
    const db = client.db("roommateFinder");
    const listings = db.collection("listings");

    app.get("/listings", async (req, res) => {
      const all = await listings.find().toArray();
      res.send(all);
    });

    app.get("/listings/featured", async (req, res) => {
      try {
        const featuredListings = await listings
          .find({ available: true })
          .limit(6)
          .toArray();
        res.send(featuredListings);
      } catch (error) {
        console.error("Failed to fetch featured listings:", error);
        res.status(500).send({ message: "Server error" });
      }
    });

    app.get("/listings/:id", async (req, res) => {
      const id = req.params.id;
      const listing = await listings.findOne({ _id: new ObjectId(id) });
      if (!listing)
        return res.status(404).send({ message: "Listing not found" });
      res.send(listing);
    });

    app.post("/listings", async (req, res) => {
      const newListing = req.body;

      // Basic validation for required fields
      if (!newListing.title || !newListing.location || !newListing.rent) {
        return res.status(400).send({ message: "Missing required fields" }); // [cite: 1]
      }

      try {
        const result = await listings.insertOne(newListing); // [cite: 1]
        res.status(201).send({
          // Consider sending a 201 status for successful creation
          message: "Listing added successfully", // [cite: 1]
          id: result.insertedId, // [cite: 1]
        });
      } catch (error) {
        console.error("Failed to add listing:", error); // Log the error to the console
        res
          .status(500)
          .send({ message: "Failed to add listing due to a server error." });
      }
    });

    app.put("/listings/:id", async (req, res) => {
      const id = req.params.id;
      const updatedData = req.body;

      const result = await listings.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedData }
      );

      if (result.matchedCount === 0) {
        return res.status(404).send({ message: "Listing not found" });
      }

      res.send({ message: "Listing updated successfully" });
    });

    app.delete("/listings/:id", async (req, res) => {
      const id = req.params.id;
      const result = await listings.deleteOne({ _id: new ObjectId(id) });

      if (result.deletedCount === 0) {
        return res.status(404).send({ message: "Listing not found" });
      }

      res.send({ message: "Listing deleted successfully" });
    });
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
  }
}

run();

app.get("/", (req, res) => {
  res.send("Roommate Finder API is running");
});

module.exports = app;
