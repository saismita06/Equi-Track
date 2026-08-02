import 'dotenv/config';
import { connectToDatabase } from '../database/mongoose';

async function main() {
    try {
        await connectToDatabase();
        console.log("OK: Database connection successful");
        process.exit(0);
    } catch (err) {
        console.error("ERROR: Database connection failed");
        console.error(err);
        process.exit(1);
    }
}

main();