import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    firstName: {
      type: String,
      trim: true,
      default: "",
    },

    lastName: {
      type: String,
      trim: true,
      default: "",
    },

    nationalCode: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    avatar: {
      type: String,
      default: "",
    },

    address: {
      province: {
        type: String,
        default: "",
      },

      city: {
        type: String,
        default: "",
      },

      postalCode: {
        type: String,
        default: "",
      },

      fullAddress: {
        type: String,
        default: "",
      },
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User =
  models.User || model("User", UserSchema);
