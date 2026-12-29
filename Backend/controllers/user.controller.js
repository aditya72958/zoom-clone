import User from "../models/user.model.js";
import bcrypt from "bcrypt";
const registerUser = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        if (typeof name !== "string" || typeof username !== "string" || typeof email !== "string" || typeof password !== "string" || !name.trim() || !username.trim() || !email.trim() || password === "") {//normally name ya email dono mai se koyi bhi undefined ya "" es tarah semicolon bas raha toh false mana jata hai aur ye trim faltu ke space ko remove karta hai.
            return res.status(400).json({ message: "Some detail are missing" });
        }
        const CheckEmail = await User.findOne({ email: `${email.trim().toLowerCase()}` })
        const CheckUserName = await User.findOne({ username: `${username.trim()}` })
        if (CheckEmail) {
            return res.status(400).json({ message: "User already registered" });
        } else if (CheckUserName) {
            return res.status(400).json({ message: "Username not available Please write another username" });
        }
        else {
            await User.create({
                name: name.trim(),
                username: username.trim(),
                email: email.trim().toLowerCase(),
                password: await bcrypt.hash(password, 10)
            })
            console.log("Succeefully registered");
            return res.status(201).json({ message: "User Succeefully registered" });
        }
    } catch (err) {
        if(err.code===11000){
            if(err.keyPattern.username===1){
                return res.status(409).json({ message: "Username already exists" });            
            }
            if(err.keyPattern.email===1){
                return res.status(409).json({ message: "Email already registered" });            
            }
            return res.status(409).json({ message: "409 Conflict" });
        }
        console.error("Registration error:", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export { registerUser };