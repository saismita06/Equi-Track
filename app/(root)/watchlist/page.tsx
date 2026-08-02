import { WATCHLIST_TABLE_HEADER } from "@/lib/constants";
import WatchlistButton from "@/components/WatchlistButton";

const WatchlistPage = () => {
    const stocks: {
        symbol: string;
        company: string;
        price: string;
        change: string;
        marketCap: string;
        peRatio: string;
    }[] = [];

    return (
        <div className="watchlist-container">
            <h1 className="text-2xl font-semibold text-gray-100 mb-6">Watchlist</h1>

            <table className="w-full text-left text-gray-300">
                <thead>
                <tr className="border-b border-gray-700">
                    {WATCHLIST_TABLE_HEADER.map((header) => (
                        <th key={header} className="py-3 px-2 text-sm font-medium text-gray-400">
                            {header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {stocks.length === 0 ? (
                    <tr>
                        <td colSpan={WATCHLIST_TABLE_HEADER.length} className="py-6 text-center text-gray-500">
                            Your watchlist is empty. Add stocks to see them here.
                        </td>
                    </tr>
                ) : (
                    stocks.map((stock) => (
                        <tr key={stock.symbol} className="border-b border-gray-800">
                            <td className="py-3 px-2">{stock.company}</td>
                            <td className="py-3 px-2">{stock.symbol}</td>
                            <td className="py-3 px-2">{stock.price}</td>
                            <td className="py-3 px-2">{stock.change}</td>
                            <td className="py-3 px-2">{stock.marketCap}</td>
                            <td className="py-3 px-2">{stock.peRatio}</td>
                            <td className="py-3 px-2">—</td>
                            <td className="py-3 px-2">
                                <WatchlistButton
                                    symbol={stock.symbol}
                                    company={stock.company}
                                    isInWatchlist={true}
                                    showTrashIcon
                                />
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    )
}

export default WatchlistPage;