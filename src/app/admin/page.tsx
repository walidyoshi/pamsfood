import { customers, packages } from "@/data/mock";
import { Users, PackageCheck, CreditCard, Search, ChevronDown, CheckCircle2, Clock, Filter, FileBarChart } from "lucide-react";
import clsx from "clsx";

export const metadata = {
    title: "Admin Dashboard | PamsFood",
};

export default function AdminPage() {
    // calculate stats
    const totalCustomers = customers.length;
    const activePlansCount = customers.filter(c => c.status === "Active").length;
    const totalPayments = customers.reduce((acc, curr) => acc + curr.amountPaid, 0);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Admin Header Content */}
            <div className="bg-pams-green pt-8 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                        <div>
                            <p className="text-white/70 font-semibold tracking-wide uppercase text-sm mb-1">Executive Overview</p>
                            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">System Admin Dashboard</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-white/80 text-sm">Last Synced: Today, 14:03</span>
                            <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors border border-white/20 flex items-center gap-2">
                                <FileBarChart size={16} /> Export CSV
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                        <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                            <Users size={28} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Total Customers</p>
                            <p className="text-3xl font-extrabold text-gray-900 mt-1">{totalCustomers}</p>
                            <p className="text-xs text-green-600 font-medium mt-1">↑ 12% from last month</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                        <div className="bg-pams-orange/10 p-4 rounded-xl text-pams-orange">
                            <PackageCheck size={28} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Active Plans</p>
                            <p className="text-3xl font-extrabold text-gray-900 mt-1">{activePlansCount}</p>
                            <p className="text-xs text-green-600 font-medium mt-1">↑ 8% from last month</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                        <div className="bg-green-50 p-4 rounded-xl text-pams-green">
                            <CreditCard size={28} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Revenue Collected</p>
                            <p className="text-3xl font-extrabold text-gray-900 mt-1">₦{totalPayments.toLocaleString()}</p>
                            <p className="text-xs text-green-600 font-medium mt-1">↑ 24% from last month</p>
                        </div>
                    </div>
                </div>

                {/* Customer Table */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h2 className="text-xl font-bold text-gray-900">Recent Customers & Plans</h2>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative w-full sm:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search customers..."
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pams-orange/50 transition-all font-medium"
                                />
                            </div>
                            <button className="bg-gray-50 border border-gray-200 text-gray-600 p-2.5 rounded-lg hover:bg-gray-100 transition-colors">
                                <Filter size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
                                    <th className="px-6 py-4">Customer</th>
                                    <th className="px-6 py-4">Package</th>
                                    <th className="px-6 py-4">Plan Type</th>
                                    <th className="px-6 py-4">Amount Paid / Total</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {customers.map((customer) => {
                                    const pkg = packages.find(p => p.id === customer.selectedPackageId);
                                    const plan = pkg?.plans.find(p => p.id === customer.selectedPlanId);

                                    return (
                                        <tr key={customer.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-pams-green/10 text-pams-green flex items-center justify-center font-bold text-lg shrink-0">
                                                        {customer.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900">{customer.name}</p>
                                                        <p className="text-xs text-gray-500">{customer.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-semibold text-gray-900">{pkg?.name}</p>
                                                <p className="text-xs text-gray-500 w-48 truncate" title={pkg?.contents.join(', ')}>
                                                    {pkg?.contents.join(', ')}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 text-gray-700">
                                                    {plan?.planType}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-gray-900">₦{customer.amountPaid.toLocaleString()}</span>
                                                    <span className="text-xs text-gray-500 font-medium">of ₦{plan?.totalCost.toLocaleString()}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={clsx(
                                                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border",
                                                    customer.status === "Active"
                                                        ? "bg-green-50 text-green-700 border-green-200"
                                                        : "bg-blue-50 text-blue-700 border-blue-200"
                                                )}>
                                                    {customer.status === "Active" ? <Clock size={12} /> : <CheckCircle2 size={12} />}
                                                    {customer.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-pams-orange hover:text-pams-orangeHover text-sm font-semibold flex items-center justify-end gap-1 ml-auto">
                                                    View <ChevronDown size={14} className="rotate-[-90deg]" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                        <p className="text-xs font-medium text-gray-500">Showing 1 to {customers.length} of {customers.length} entries</p>
                        <div className="flex gap-1">
                            <button className="px-3 py-1 text-xs font-medium border border-gray-200 rounded text-gray-400 cursor-not-allowed bg-white">Prev</button>
                            <button className="px-3 py-1 text-xs font-medium border border-gray-200 rounded text-gray-400 cursor-not-allowed bg-white">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
