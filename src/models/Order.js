import { Schema, model, models } from "mongoose";

const OrderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        title: String,

        price: Number,

        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    totalPrice: {
      type: Number,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
      ],
      default: "pending",
    },

    deliveryStatus: {
      type: String,
      enum: [
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ],
      default: "processing",
    },

    shippingAddress: {
      fullName: String,
      phone: String,
      province: String,
      city: String,
      postalCode: String,
      fullAddress: String,
    },

    trackingCode: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export const Order =
  models.Order || model("Order", OrderSchema);
