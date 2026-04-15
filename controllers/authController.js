const { json } = require('express');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

//Signup
const signup = async (req, res) => {
    try{
        const {username, email, password} = req.body;
         
        if(!username || !email || !password){
            return res.status(400).json({message: "All are required"});
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "Already exist"});
        }

        const newUser = new User({
            username,
            email,
            password
        });

        await newUser.save();

        res.status(200).json({message: "User Registered"});
    }catch (error){
        res.status(500).json({message: "Server error", error: error.message});
    }
}

//Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (password !== user.password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {signup, login};