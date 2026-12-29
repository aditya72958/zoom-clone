import express from "express";
import { registerUser } from "../controllers/user.controller.js";
const router = express.Router();

router.post('/register',registerUser);
router.post('/login', (req, res) => {
  res.send('login successfully');
});
router.get("/profile",(req,res)=>{
    res.send("user profile");
});

export default router;