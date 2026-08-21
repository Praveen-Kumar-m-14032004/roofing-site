import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";

const REQUIRED_FIELDS = ["name", "phone", "email", "address", "serviceType", "preferredDate"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required field(s): ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const appointment = await Appointment.create({
      name: body.name,
      phone: body.phone,
      email: body.email,
      address: body.address,
      serviceType: body.serviceType,
      preferredDate: body.preferredDate,
      message: body.message || "",
    });

    return NextResponse.json({ success: true, id: appointment._id }, { status: 201 });
  } catch (err) {
    console.error("Failed to create appointment:", err);
    return NextResponse.json(
      { error: "Something went wrong saving your request. Please try again." },
      { status: 500 }
    );
  }
}

// Simple listing endpoint for internal/admin use while testing.
// Lock this down (auth) before going live with real customer data.
export async function GET() {
  try {
    await connectToDatabase();
    const appointments = await Appointment.find().sort({ createdAt: -1 }).limit(100);
    return NextResponse.json({ appointments });
  } catch (err) {
    console.error("Failed to fetch appointments:", err);
    return NextResponse.json({ error: "Could not load appointments." }, { status: 500 });
  }
}
