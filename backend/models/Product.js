import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },
    description: { 
      type: String, 
      required: true
    },
    price: { 
      type: Number, 
      required: true, 
      min: 0 
    },
    category: { type: String, 
      required: true, 
      index: true 
    },
    imageUrl: { 
      type: String, 
      default: "" 
    },
    stock: { 
      type: Number, 
      required: true, 
      min: 0, 
      default: 0 
    },
    rating: { type: Number, 
      default: 0, 
      min: 0, 
      max: 5 
    },
  },
  { timestamps: true }
);

// Text index for basic search
productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
