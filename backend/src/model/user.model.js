import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email"]
    },
    password: {
        type: String,
        required: true
    }
},
{
    timestamps:true
}
)

userSchema.pre("save",async (password) => {
    if(!this.isModified(password))return;
    this.password= await bcrypt.hash(this.password,12)
})

userSchema.method.comparePassword= async (plain) => {
    return bcrypt.compare(plain,this.password);
}


userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});
export default mongoose.model("user", userSchema);