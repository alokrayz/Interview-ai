import { userModel } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import tokenBlacklistModel from "../models/blacklist.model.js";



/**
 * @name registerUserController
 * @description Register a new user, expects username,email and password in the request body
 * @access Public
 */

async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if(!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const isUserAlreadyRegistered = await userModel.findOne({
         $or: [{ username }, { email }]
        });
    if (isUserAlreadyRegistered) {
        return res.status(400).json({ message: "User already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = new userModel({
    username,
    email,
    password: hash,
});

await newUser.save();

    const token = jwt.sign({ id: newUser._id, username: newUser.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d",}
    );

    res.cookie("token", token, { httpOnly: true });

    res.status(201).json({ message: "User registered successfully", user:{
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
    }});
}

/**
 * @name loginUserController
 * @description Login an existing user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

       const token = jwt.sign({ id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d",}
    );

    res.cookie("token", token, { httpOnly: true });
    res.status(200).json({ message: "User logged in successfully", user:{
        id: user._id,
        username: user.username,
        email: user.email
    }});


}

/**
 * @name logoutUserController
 * @description Logout the user by clearing the token cookie and add token in blacklist
 * @access Public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(400).json({ message: "No token found" });
    }
    if(token){
        await tokenBlacklistModel.create({ token });
    }
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
}   

/**
 * @name getMeController
 * @description Get the current logged-in user deatils, expects token in the cookie
 * @access Private
 */
async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ 
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}



export default { registerUserController, loginUserController, logoutUserController, getMeController };