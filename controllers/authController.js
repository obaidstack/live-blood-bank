import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const userExists = await User.findOne({
            email: req.body.email
        });
        if(userExists) {
            return res.status(200).send({
                success: false,
                message: 'User already exists.',
            });
        }
        //hashing the password
        const salt = await bcrypt.genSalt(10);
        const hashPwd = await bcrypt.hash(req.body.password, salt);
        req.body.password = hashPwd;

        //creating a user
        const user = new User(req.body);
        await user.save();
        return res.status(201).send({
            success: true,
            message: 'User registered successfully.',
            user,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in register API.',
            error,
        });
    }
};

export const login = async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        });
        if(!user) {
            return res.status(404).send({
                success: false,
                message: 'Invalid credentials provided.',
            });
        }
        const comparePwd = await bcrypt.compare(req.body.password, user.password);
        if(!comparePwd) {
            return res.status(500).send({
                success: false,
                message: 'Invalid credentials provided.',
            });
        }
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        return res.status(200).send({
            success: true,
            message: 'Logged in successfully.',
            token,
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in login API.',
            error,
        });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findOne({
            _id: req.body.userId
        });
        return res.status(200).send({
            success: true,
            message: "User fetched succesfully.",
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            sucess: false,
            message: "Unable to get current user.",
            error,
        });
    }
};