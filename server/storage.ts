import { type User, type InsertUser, type Hospital, type InsertHospital } from "@shared/schema";
import { randomUUID } from "crypto";
import hospitalsData from "../client/src/data/hospitals.json";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getHospitalsByRegion(region: string): Promise<Hospital[]>;
  getNearbyHospitals(lat: number, lng: number, limit?: number): Promise<Hospital[]>;
  getHospitalById(id: string): Promise<Hospital | undefined>;
  getAllHospitals(): Promise<Hospital[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private hospitals: Map<string, Hospital>;

  constructor() {
    this.users = new Map();
    this.hospitals = new Map();
    this.loadHospitals();
  }

  private loadHospitals() {
    // Load hospitals from JSON data
    hospitalsData.forEach((hospital: any) => {
      const hospitalRecord: Hospital = {
        id: hospital.id,
        name: hospital.name,
        address: hospital.address,
        latitude: hospital.latitude,
        longitude: hospital.longitude,
        region: hospital.region,
        phone: hospital.phone,
        rating: hospital.rating,
        specialties: hospital.specialties,
        images: hospital.images,
        status: hospital.status,
        description: hospital.description,
        isEmergency: hospital.isEmergency,
      };
      this.hospitals.set(hospital.id, hospitalRecord);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getHospitalsByRegion(region: string): Promise<Hospital[]> {
    return Array.from(this.hospitals.values()).filter(
      (hospital) => hospital.region === region
    );
  }

  async getNearbyHospitals(lat: number, lng: number, limit: number = 10): Promise<Hospital[]> {
    const hospitalsWithDistance = Array.from(this.hospitals.values())
      .map((hospital) => ({
        ...hospital,
        distance: this.calculateDistance(lat, lng, hospital.latitude, hospital.longitude)
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);

    return hospitalsWithDistance;
  }

  async getHospitalById(id: string): Promise<Hospital | undefined> {
    return this.hospitals.get(id);
  }

  async getAllHospitals(): Promise<Hospital[]> {
    return Array.from(this.hospitals.values());
  }

  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.deg2rad(lat2 - lat1);
    const dLng = this.deg2rad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}

export const storage = new MemStorage();
