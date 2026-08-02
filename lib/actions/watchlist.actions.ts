'use server';

import { connectToDatabase } from '@/database/mongoose';
import { Watchlist } from '@/database/models/watchlist.model';
import { getQuote, getProfile, getFinancials } from '@/lib/actions/finnhub.actions';

export async function getWatchlistSymbolsByEmail(email: string): Promise<string[]> {
    if (!email) return [];

    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('MongoDB connection not found');

        const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });

        if (!user) return [];

        const userId = (user.id as string) || String(user._id || '');
        if (!userId) return [];

        const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
        return items.map((i) => String(i.symbol));
    } catch (err) {
        console.error('getWatchlistSymbolsByEmail error:', err);
        return [];
    }
}

export async function getWatchlistWithData(email: string): Promise<StockWithData[]> {
    if (!email) return [];

    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('MongoDB connection not found');

        const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
        if (!user) return [];

        const userId = (user.id as string) || String(user._id || '');
        if (!userId) return [];

        const items = await Watchlist.find({ userId }).lean();

        const enriched = await Promise.all(
            items.map(async (item): Promise<StockWithData> => {
                const symbol = String(item.symbol);
                const [quote, profile, financials] = await Promise.all([
                    getQuote(symbol),
                    getProfile(symbol),
                    getFinancials(symbol),
                ]);

                const currentPrice = quote?.c;
                const changePercent = quote?.dp;
                const marketCap = profile?.marketCapitalization;
                const peRatio = financials?.metric?.peBasicExclExtraTTM;

                return {
                    userId,
                    symbol,
                    company: item.company,
                    addedAt: item.addedAt,
                    currentPrice,
                    changePercent,
                    priceFormatted: currentPrice != null ? `$${currentPrice.toFixed(2)}` : 'N/A',
                    changeFormatted: changePercent != null ? `${changePercent >= 0 ? '+' : ''}${changePercent.toFixed(2)}%` : 'N/A',
                    marketCap: marketCap != null ? `$${(marketCap / 1000).toFixed(2)}B` : 'N/A',
                    peRatio: peRatio != null ? peRatio.toFixed(2) : 'N/A',
                };
            })
        );

        return enriched;
    } catch (err) {
        console.error('getWatchlistWithData error:', err);
        return [];
    }
}