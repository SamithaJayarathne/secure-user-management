
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "./config/db.js";
import User from "./models/User.js";

const testCRUD = async () => {

    try {

        // 1. Connect Database
        await connectDB();

        // 2. CREATE
        const hashedPassword = await bcrypt.hash(
            "Temporary123",
            12
        );

        const user = await User.create({
            name: "Kasun Perera",
            email: `kasun.${Date.now()}@example.com`,
            password: hashedPassword
        });

        console.log("\n--- CREATE ---");
        console.log("User created:", user._id);

        // 3. READ
        const foundUser = await User.findById(user._id)
            .select("name email role");

        console.log("\n--- READ ---");
        console.log(foundUser);

        // 4. UPDATE
        const updatedUser = await User.findByIdAndUpdate(
            user._id,
            { name: "Kasun Silva" },
            { new: true, runValidators: true }
        ).select("name email role");

        console.log("\n--- UPDATE ---");
        console.log(updatedUser);

        // 5. DELETE
        const deletedUser = await User.findByIdAndDelete(
            user._id
        );

        console.log("\n--- DELETE ---");
        console.log("Deleted:", deletedUser !== null);

        // 6. VERIFY DELETE
        const checkUser = await User.findById(user._id);

        console.log("\n--- VERIFY ---");
        console.log("User exists:", checkUser !== null);

    } catch (error) {

        console.error("Error:", error.message);

    } finally {

        await mongoose.disconnect();
        console.log("\nDatabase connection closed.");

    }
};

testCRUD();
