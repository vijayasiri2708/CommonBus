import mongoose from "mongoose";

const stopSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
  },
  arrivalTime: {
    type: String,
    required: true,
  },
  departureTime: {
    type: String,
    required: true,
  },
  distanceFromPrevious: {
    type: Number,
    required: true,
    default: 0,
  },
});

const busSchema = new mongoose.Schema(
  {
    busName: {
      type: String,
      required: true,
    },

    operator: {
      type: String,
      required: true,
    },

    busType: {
      type: String,
      enum: ["AC", "Non AC"],
      required: true,
    },

    seatType: {
      type: String,
      enum: ["Sleeper", "Seater"],
      required: true,
    },

    totalSeats: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      required: true,
    },

    farePerKm: {
      type: Number,
      required: true,
    },

    route: [stopSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Bus", busSchema);