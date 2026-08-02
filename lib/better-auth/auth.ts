import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { connectToDatabase } from "@/database/mongoose";
import { nextCookies } from "better-auth/next-js";

const createAuth = async () => {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;

    if (!db) throw new Error('MongoDB connection not found');

    const secret = process.env.BETTER_AUTH_SECRET;
    const baseURL = process.env.BETTER_AUTH_URL;

    if (!secret) throw new Error('BETTER_AUTH_SECRET must be set within .env');
    if (!baseURL) throw new Error('BETTER_AUTH_URL must be set within .env');

    return betterAuth({
        database: mongodbAdapter(db),
        secret,
        baseURL,
        emailAndPassword: {
            enabled: true,
            disableSignUp: false,
            requireEmailVerification: false,
            minPasswordLength: 8,
            maxPasswordLength: 128,
            autoSignIn: true,
        },
        plugins: [nextCookies()],
    });
}

let authPromise: ReturnType<typeof createAuth> | null = null;

export const getAuth = () => {
    if (!authPromise) authPromise = createAuth();
    return authPromise;
}

export const auth = await getAuth();