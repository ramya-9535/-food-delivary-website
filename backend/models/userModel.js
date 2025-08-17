import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  cartData: {    // ✅ correct spelling
    type: Object,
    default: {}
  }
});


const userModel =mongoose.models.user|| mongoose.model("user", userSchema);

export default userModel;


