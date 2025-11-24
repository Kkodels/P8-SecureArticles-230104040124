function notFound(req, res, next) {
    res.status(404).json({
        success: false,
        message: "Resource not found",
        path: req.originalUrl,
    });
}

module.exports = notFound;
