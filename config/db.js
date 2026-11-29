import mongoose from "mongoose";
import colors from "colors";

export const connDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log(`Connected to ${mongoose.connection.host}`.bgMagenta.black);
    } catch (error) {
        console.error(`DB error: ${error.message}`.bgRed.white);
        throw error;
    }
};