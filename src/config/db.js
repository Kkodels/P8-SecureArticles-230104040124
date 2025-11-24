const mongoose = require("mongoose");
const { dbUri } = require("../config/env");
const logger = require("../utils/logger");

async function connectDB() {
    if (!dbUri) {
        logger.warn("[DB] DB_URI belum diset. Skip koneksi DB.");
        return;
    }

    try {
        await mongoose.connect(dbUri);
        logger.info("[DB] MongoDB connected");
    } catch (err) {
        logger.error("[DB ERROR] MongoDB connection failed");
        // JANGAN exit di langkah 1
        logger.warn("[DB] App tetap jalan tanpa DB (sementara).");
    }
}

module.exports = { connectDB };
