import mongoose from "mongoose";

const contactLeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address."]
    },
    message: { type: String, required: true, trim: true, minlength: 5, maxlength: 2000 }
  },
  { timestamps: true }
);

contactLeadSchema.index({ createdAt: -1 });
contactLeadSchema.index({ email: 1, createdAt: -1 });

export const ContactLead = mongoose.model("ContactLead", contactLeadSchema);
