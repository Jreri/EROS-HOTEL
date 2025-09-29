import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";
import { RoomData } from "../src/data/roomData.ts";
import { format } from "date-fns";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:8080",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

// Booking route
app.post("/api/book", async (req, res) => {
  try {
    console.log("📥 Incoming booking request:", req.body);

    const {
      fullName,
      name,
      email,
      phone,
      phoneNumber,
      roomType,
      checkIn,
      checkOut,
      numberOfGuests,
    } = req.body;

    // Normalize customer fields (always use these in emails)
    const customerName = fullName || name;
    const customerPhone = phoneNumber || phone;

    // Validate required fields
    const missingFields: string[] = [];
    if (!customerName) missingFields.push("fullName/name");
    if (!email) missingFields.push("email");
    if (!customerPhone) missingFields.push("phone/phoneNumber");
    if (!roomType) missingFields.push("roomType");
    if (!checkIn) missingFields.push("checkIn");
    if (!checkOut) missingFields.push("checkOut");

    if (missingFields.length > 0) {
      console.warn("⚠️ Missing fields:", missingFields);
      return res.status(400).json({
        success: false,
        message: `Missing fields: ${missingFields.join(", ")}`,
      });
    }

    // Look up room details
    const room = RoomData[roomType];
    const price = room ? room.price : "N/A";

    // Format dates
    let formattedCheckIn: string, formattedCheckOut: string;
    try {
      formattedCheckIn = format(new Date(checkIn), "EEEE, MMMM d, yyyy, hh:mm a");
      formattedCheckOut = format(new Date(checkOut), "EEEE, MMMM d, yyyy, hh:mm a");
    } catch (err) {
      console.error("❌ Date formatting error:", err);
      return res.status(400).json({
        success: false,
        message: "Invalid date format for checkIn or checkOut",
      });
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.verify();
    console.log("✅ SMTP connection verified");

    // -------------------
    // Customer Email
    // -------------------
    await transporter.sendMail({
      from: `"Eros Hotel" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: "Your Booking Confirmation - Eros Hotel",
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 650px; margin: auto; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.1);">
          <div style="background: linear-gradient(90deg, #b794f4, #6b46c1); padding: 30px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 28px;">Booking Confirmed!</h1>
            <p style="margin-top: 8px; font-size: 16px;">Thank you, ${customerName}</p>
          </div>
          <div style="background-color: #fff; padding: 30px;">
            <h2 style="color: #2c3e50; margin-top: 0;">Reservation Details</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Room Type</td>
                <td style="padding: 12px;">${roomType}</td>
              </tr>
              <tr>
                <td style="padding: 12px; font-weight: bold;">Check-In</td>
                <td style="padding: 12px;">${formattedCheckIn}</td>
              </tr>
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Check-Out</td>
                <td style="padding: 12px;">${formattedCheckOut}</td>
              </tr>
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Price</td>
                <td style="padding: 12px;">${price}</td>
              </tr>
            </table>
            <p style="margin-top: 25px; font-size: 16px; color: #34495e;">
              We look forward to welcoming you at <strong>Eros Hotel</strong>. For inquiries, contact us at 
              <a href="mailto:${process.env.SMTP_EMAIL}" style="color: #6b46c1;">${process.env.SMTP_EMAIL}</a>.
            </p>
          </div>
          <div style="background-color: #f1f1f1; text-align: center; padding: 15px; color: #7f8c8d; font-size: 13px;">
            &copy; ${new Date().getFullYear()} Eros Hotel. All rights reserved.
          </div>
        </div>
      `,
    });

    // -------------------
    // Admin Email
    // -------------------
    await transporter.sendMail({
      from: `"Eros Hotel Booking" <${process.env.SMTP_EMAIL}>`,
      to: process.env.SMTP_EMAIL,
      subject: "New Booking Received - Eros Hotel",
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 650px; margin: auto; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.1);">
          <div style="background: linear-gradient(90deg, #f56565, #c53030); padding: 30px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 28px;">New Booking Received!</h1>
          </div>
          <div style="background-color: #fff; padding: 30px;">
            <h2 style="color: #2c3e50; margin-top: 0;">Customer & Booking Details</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Customer Name</td>
                <td style="padding: 12px;">${customerName}</td>
              </tr>
              <tr>
                <td style="padding: 12px; font-weight: bold;">Email</td>
                <td style="padding: 12px;">${email}</td>
              </tr>
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Phone</td>
                <td style="padding: 12px;">${customerPhone}</td>
              </tr>
              <tr>
                <td style="padding: 12px; font-weight: bold;">Room Type</td>
                <td style="padding: 12px;">${roomType}</td>
              </tr>
              <tr style="background-color: #f7f7f7;">
                <td style="padding: 12px; font-weight: bold;">Check-In</td>
                <td style="padding: 12px;">${formattedCheckIn}</td>
              </tr>
              <tr>
                <td style="padding: 12px; font-weight: bold;">Check-Out</td>
                <td style="padding: 12px;">${formattedCheckOut}</td>
              </tr>
              <tr>
                <td style="padding: 12px; font-weight: bold;">Price</td>
                <td style="padding: 12px;">${price}</td>
              </tr>
            </table>
            <p style="margin-top: 25px; font-size: 16px; color: #34495e;">
              Please ensure the customer is prepared for their stay. Check all booking details carefully.
            </p>
          </div>
          <div style="background-color: #f1f1f1; text-align: center; padding: 15px; color: #7f8c8d; font-size: 13px;">
            &copy; ${new Date().getFullYear()} Eros Hotel Admin.
          </div>
        </div>
      `,
    });

    res.json({
      success: true,
      message: "Booking processed and emails sent",
      data: {
        customerName,
        email,
        customerPhone,
        roomType,
        numberOfGuests,
        checkIn,
        checkOut,
        price,
      },
    });
  } catch (error: any) {
    console.error("❌ Booking error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to process booking",
    });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
