import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {

    try {

        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. Please login."
            });
        }

        const decoded = jwt.verify(
            token,

            process.env.JWT_SECRET
        );

        req.user = {
            userId: decoded.userId,
            role: decoded.role
        };

        next();

    } catch (error) {
        console.error("JWT Error Name:", error.name);
        console.error("JWT Error Message:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }

};