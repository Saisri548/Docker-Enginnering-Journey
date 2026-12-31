const errorHandler = (error, req, res, next) => {

    console.error("Backend Error:", error);

    // Duplicate email
    if (error.code === "23505") {
        return res.status(409).json({
            success: false,
            message: "Student email already exists"
        });
    }

    // Invalid PostgreSQL ID
    if (error.code === "22P02") {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

export default errorHandler;