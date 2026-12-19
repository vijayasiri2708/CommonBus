import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    bus: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
      required: true,
    },

    bookingId: {
      type: String,
      required: true,
    },

    passengers: [
      {
        seat: {
          type: String,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        age: {
          type: Number,
          required: true,
        },
        gender: {
          type: String,
          required: true,
        },
        from: {
          type: String,
          required: true,
        },
        to: {
          type: String,
          required: true,
        },
        fare: {
          type: Number,
          required: true,
        },
      },
    ],

    totalFare: Number,

    journeyDate: Date,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Booking", bookingSchema);