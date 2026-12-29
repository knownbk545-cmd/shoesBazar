
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            return;
        }

        if (mongoose.connection.readyState === 2) {
            await mongoose.connection.asPromise();
            return;
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected Successfully!');
    } catch (error) {
        console.error('Database Error:', error.message);
        throw error;
    }
};

module.exports = connectDB;
