import mongoose, { Schema, models, model } from "mongoose";

export interface AppointmentDoc {
  name: string;
  phone: string;
  email: string;
  address: string;
  serviceType: "inspection" | "repair" | "replacement" | "new-fitting" | "gutters";
  preferredDate: string;
  message?: string;
  status: "new" | "contacted" | "scheduled" | "completed";
  createdAt: Date;
}

const AppointmentSchema = new Schema<AppointmentDoc>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  serviceType: {
    type: String,
    enum: ["inspection", "repair", "replacement", "new-fitting", "gutters"],
    required: true,
  },
  preferredDate: { type: String, required: true },
  message: { type: String },
  status: {
    type: String,
    enum: ["new", "contacted", "scheduled", "completed"],
    default: "new",
  },
  createdAt: { type: Date, default: Date.now },
});

// Avoid recompiling the model on every hot reload in dev.
export const Appointment =
  models.Appointment || model<AppointmentDoc>("Appointment", AppointmentSchema);

export default Appointment;
export type { mongoose };
