const errorMiddleware = (err, req, res, next) => {
    console.error("Backend Error:", err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

export default errorMiddleware;