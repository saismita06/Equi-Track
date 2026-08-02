import mongoose from 'mongoose';
import 'dotenv/config';

const MONGODB_URI = process.env.MONGODB_URI;

async function main() {
    if (!MONGODB_URI) {
        console.error('ERROR: MONGODB_URI is not set in .env');
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGODB_URI);
        console.log('OK: Database connection successful');
        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('ERROR: Database connection failed');
        console.error(err);
        process.exit(1);
    }
}

main();