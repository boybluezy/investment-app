import mongoose from "mongoose";

const InvestmentSchema = new mongoose.Schema({
  userId: String,
  asset: String,
  amount: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Investment ||
  mongoose.model("Investment", InvestmentSchema);