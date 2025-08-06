import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get hospitals by region
  app.get("/api/hospitals/region/:region", async (req, res) => {
    try {
      const region = req.params.region;
      const hospitals = await storage.getHospitalsByRegion(region);
      res.json(hospitals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hospitals by region" });
    }
  });

  // Get nearby hospitals
  app.get("/api/hospitals/nearby", async (req, res) => {
    try {
      const schema = z.object({
        lat: z.string().transform(Number),
        lng: z.string().transform(Number),
        limit: z.string().transform(Number).optional().default("5"),
      });
      
      const { lat, lng, limit } = schema.parse(req.query);
      const hospitals = await storage.getNearbyHospitals(lat, lng, limit || 5);
      res.json(hospitals);
    } catch (error) {
      res.status(400).json({ message: "Invalid coordinates provided" });
    }
  });

  // Get all hospitals
  app.get("/api/hospitals", async (req, res) => {
    try {
      const hospitals = await storage.getAllHospitals();
      res.json(hospitals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hospitals" });
    }
  });

  // Get hospital by ID
  app.get("/api/hospitals/:id", async (req, res) => {
    try {
      const hospital = await storage.getHospitalById(req.params.id);
      if (!hospital) {
        return res.status(404).json({ message: "Hospital not found" });
      }
      res.json(hospital);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hospital" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
