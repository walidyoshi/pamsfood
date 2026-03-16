import Link from "next/link";
import Image from "next/image";
import { packages, customers } from "@/data/mock";
import { Phone, MessageCircle, Mail, Clock, CheckCircle2, Package as PackageIcon, CreditCard, ChevronRight } from "lucide-react";

export const metadata = {
    title: "My Dashboard | PamsFood",
};

export default function DashboardPage() {
    // Mock login with first active customer
    const user = customers[0];
    const userPackage = packages.find(p => p.id === user.selectedPackageId);
    const userPlan = userPackage?.plans.find(p => p.id === user.selectedPlanId);

    // Calculate progress safely
    let progressPercentage = 0;
    let nextPaymentAmount = 0;
    let remainingPayments = 0;
    let totalPayments = 1;

    if (userPlan) {
        nextPaymentAmount = userPlan.amountPerPeriod;
        progressPercentage = Math.min(100, Math.round((user.amountPaid / userPlan.totalCost) * 100));

        // Roughly estimate payments
        totalPayments = Math.ceil(userPlan.totalCost / userPlan.amountPerPeriod);
        const paymentsMade = Math.floor(user.amountPaid / userPlan.amountPerPeriod);
        remainingPayments = totalPayments - paymentsMade;
    }

    // Get next due date (mock: +7 days from now)
    const nextDueDate = new Date();
    nextDueDate.setDate(nextDueDate.getDate() + 7);
    const formattedDate = nextDueDate.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="min-h-screen bg-gray-50 pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Greeting */}
                <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3 mb-2">
                            Hello, {user.name.split(' ')[0]} <span className="animate-wave origin-bottom-right">👋</span>
                        </h1>
                        <p className="text-gray-500">Welcome back to your PamsFood dashboard.</p>
                    </div>
                    <Link
                        href="/packages"
                        className="inline-flex items-center text-sm font-semibold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 px-4 py-2.5 rounded-xl transition-all shadow-sm"
                    >
                        <PackageIcon size={16} className="mr-2 text-pams-orange" />
                        Browse More Packages
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content (Active Plans) */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <CheckCircle2 size={24} className="text-pams-green" /> Your Active Plans
                        </h2>

                        {userPackage && userPlan ? (
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                                {user.status === 'Active' && (
                                    <div className="absolute top-6 right-6 bg-green-100 text-green-700 px-3 py-1 text-xs font-bold rounded-full border border-green-200 shadow-sm flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Active
                                    </div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-6 mb-8">
                                    <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden shrink-0 border border-gray-100 shadow-sm">
                                        <Image
                                            src={userPackage.image}
                                            alt={userPackage.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2 pr-20">{userPackage.name}</h3>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="bg-pams-orange/10 text-pams-orange text-xs font-bold px-2.5 py-1 rounded-md">
                                                {userPlan.planType}
                                            </span>
                                            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-md">
                                                ₦{userPlan.amountPerPeriod.toLocaleString()} / {userPlan.duration}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 flex items-center gap-1.5">
                                            <CreditCard size={14} /> Total Cost: ₦{userPlan.totalCost.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mb-6">
                                    <div className="flex justify-between items-end mb-3">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Payment Progress</p>
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                ₦{user.amountPaid.toLocaleString()} paid of ₦{userPlan.totalCost.toLocaleString()}
                                            </p>
                                        </div>
                                        <span className="text-lg font-extrabold text-pams-green">{progressPercentage}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
                                        <div
                                            className="bg-pams-green h-3 rounded-full transition-all duration-1000 ease-out relative"
                                            style={{ width: `${progressPercentage}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 text-right">
                                        {totalPayments - remainingPayments} of {totalPayments} payments made
                                    </p>
                                </div>

                                {/* Next Payment Card */}
                                {user.status === 'Active' && (
                                    <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-white p-2.5 rounded-full text-pams-orange shadow-sm shrink-0">
                                                <Clock size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-orange-800 uppercase tracking-wide">Next Payment Due</p>
                                                <p className="text-lg font-bold text-gray-900 mt-1">{formattedDate}</p>
                                                <p className="text-sm font-medium text-pams-orange mt-0.5">₦{nextPaymentAmount.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <button className="bg-pams-orange hover:bg-pams-orangeHover text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md sm:w-auto w-full">
                                            Pay Now
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-gray-100">
                                <PackageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Plans</h3>
                                <p className="text-gray-500 mb-6">You haven&apos;t subscribed to any food packages yet.</p>
                                <Link
                                    href="/packages"
                                    className="inline-flex bg-pams-green hover:bg-pams-greenHover text-white px-6 py-3 rounded-xl font-bold transition-colors"
                                >
                                    Browse Packages
                                </Link>
                            </div>
                        )}

                        <div className="mt-8 flex items-center justify-between bg-white p-4 sm:px-6 py-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:border-pams-green/30 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="bg-gray-100 p-3 rounded-full text-gray-600 group-hover:bg-green-50 group-hover:text-pams-green transition-colors">
                                    <CreditCard size={20} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Payment History</p>
                                    <p className="text-xs text-gray-500">View all your past transactions</p>
                                </div>
                            </div>
                            <ChevronRight size={20} className="text-gray-400 group-hover:text-pams-green group-hover:translate-x-1 transition-all" />
                        </div>
                    </div>

                    {/* Sidebar (Contact Info) */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <MessageCircle size={24} className="text-pams-orange" /> Help & Support
                        </h2>

                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                Need help with your payments, delivery, or want to modify your plan? Our customer support team is always ready to assist you.
                            </p>

                            <div className="space-y-4">
                                <a href="tel:+234800PAMSFOOD" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-green-50 hover:border-green-100 transition-colors border border-transparent group">
                                    <div className="bg-white p-2.5 rounded-full text-gray-400 shadow-sm group-hover:text-pams-green group-hover:shadow text-sm">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Call Us (Toll Free)</p>
                                        <p className="font-bold text-gray-900 group-hover:text-pams-green transition-colors">0800 PAM SFOOD</p>
                                    </div>
                                </a>

                                <a href="https://wa.me/2348012345678" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-green-50 hover:border-green-100 transition-colors border border-transparent group">
                                    <div className="bg-white p-2.5 rounded-full text-gray-400 shadow-sm group-hover:text-green-600 group-hover:shadow text-sm flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 1.74.45 3.39 1.25 4.85L2 22l5.3-1.12C8.71 21.61 10.32 22 12 22c5.52 22 10 17.52 10 12S17.52 2 12 2zm4.5 14c-.18.49-1.04.94-1.5.99-.41.04-.92.1-2.43-.52-1.81-.74-2.98-2.6-3.06-2.7-.08-.11-.73-.97-.73-1.85 0-.88.46-1.32.62-1.49.16-.17.35-.21.46-.21.12 0 .23.01.33.01.12 0 .28-.05.43.32.16.38.53 1.3.57 1.39.04.09.07.2.01.31-.06.11-.1.17-.2.27-.08.09-.18.21-.25.29-.08.09-.2.24.03.62.22.38.99 1.63 2.13 2.65.98.88 1.93 1.14 2.14 1.24.21.1.33.08.45-.05.12-.13.52-.61.66-.82.14-.21.28-.18.47-.11.19.07 1.21.57 1.42.68.21.11.35.16.4.25.05.09.05.52-.13 1.01z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">WhatsApp</p>
                                        <p className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">+234 801 234 5678</p>
                                    </div>
                                </a>

                                <a href="mailto:support@pamsfood.com" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-orange-50 hover:border-orange-100 transition-colors border border-transparent group">
                                    <div className="bg-white p-2.5 rounded-full text-gray-400 shadow-sm group-hover:text-pams-orange group-hover:shadow text-sm">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Email Support</p>
                                        <p className="font-bold text-gray-900 group-hover:text-pams-orange transition-colors">support@pamsfood.com</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
