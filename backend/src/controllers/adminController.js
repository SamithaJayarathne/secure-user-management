export const getAdminDashboard = (req, res) => {

    return res.status(200).json({
        success: true,
        message: "Welcome to Admin Dashboard",
        admin: {
            id: req.user.userId,
            role: req.user.role
        }
    });

};