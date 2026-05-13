import { Schema, model, models } from "mongoose";

const PaymentSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    order: {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },

    amount: Number,

    authority: String,

    refId: String,

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export const Payment =
  models.Payment || model("Payment", PaymentSchema);
