import express from 'express';
import mongoose from "mongoose";
import { nanoid } from "nanoid";


import ShortURL from '../Strucutre/Schema.js'
const Route=express.Router();
Route.post("/api/create", async (req, res) => {
  const { longUrl, customCode } = req.body;

  const shortCode = customCode || nanoid(6);
  const shortUrl = `http://localhost:4000/${shortCode}`;

  const newURL = new ShortURL({
    longUrl,
    shortCode,
    clicks: 0,
    lastClicked: null,
  });

  await newURL.save();
  res.json({ shortUrl });
});
Route.get("/api/all", async (req, res) => {
  const urls = await ShortURL.find();
  res.json(urls);
});
Route.get("/api/stats", async (req, res) => {
  const urls = await ShortURL.find();

  const totalUrls = urls.length;
  const totalClicks = urls.reduce((sum, item) => sum + item.clicks, 0);

  const mostClicked = urls.sort((a, b) => b.clicks - a.clicks)[0];

  res.json({
    totalUrls,
    totalClicks,
    mostClicked,
  });
});
Route.get("/api/health", (req, res) => {
  res.json({
    server: "UP",
    database:
      mongoose.connection.readyState === 1 ? "Connected" : "Not Connected",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});
Route.get("/:code", async (req, res) => {
  const data = await ShortURL.findOne({ shortCode: req.params.code });

  if (!data) return res.status(404).send("URL not found");

  data.clicks += 1;
  data.lastClicked = new Date();
  await data.save();

  res.redirect(data.longUrl);
});
export default Route;
