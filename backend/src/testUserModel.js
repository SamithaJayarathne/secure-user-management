import User from "./models/User.js";

const testUser = new User({
    name: "  Kasun Perera  ",
    email: "KASUN@GMAIL.COM",
    password: "Temporary123"
});

try {

    await testUser.validate();

    console.log("User validation successful!");

    console.log({
        name: testUser.name,
        email: testUser.email,
        role: testUser.role
    });

} catch (error) {

    console.log("Validation failed:", error.message);
}