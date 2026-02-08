'use client';

export default function Summary({ expenses }) {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    const monthlyTotal = expenses
        .filter(item => item.date.startsWith(currentMonth))
        .reduce((sum, item) => sum + item.amount, 0);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-indigo-600 p-6 rounded-lg shadow-md text-white flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-semibold">Total Spent</h2>
                    <p className="text-sm opacity-80">All time</p>
                </div>
                <p className="text-3xl font-bold">${total.toFixed(2)}</p>
            </div>
            <div className="bg-emerald-600 p-6 rounded-lg shadow-md text-white flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-semibold">Monthly Total</h2>
                    <p className="text-sm opacity-80">This month</p>
                </div>
                <p className="text-3xl font-bold">${monthlyTotal.toFixed(2)}</p>
            </div>
        </div>
    );
}
