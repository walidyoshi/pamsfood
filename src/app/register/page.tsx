"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { packages } from "@/data/mock";
import { User, Phone, Mail, MapPin, Lock, ArrowRight, Package as PackageIcon, ShieldCheck } from "lucide-react";

function RegisterForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pkgId = searchParams.get("pkg");
    const planId = searchParams.get("plan");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        password: "",
    });

    const selectedPkg = packages.find(p => p.id === pkgId);
    const selectedPlan = selectedPkg?.plans.find(p => p.id === planId);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call and account creation
        setTimeout(() => {
            let redirectUrl = `/welcome?name=${encodeURIComponent(formData.fullName)}`;
            if (pkgId && planId) {
                redirectUrl += `&pkg=${pkgId}&plan=${planId}`;
            }
            router.push(redirectUrl);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Create your account</h2>
                <p className="text-gray-500 mb-8">Join PamsFood to get quality food items delivered easily.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <User size={18} />
                                </div>
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="pl-11 w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pams-orange/50 focus:bg-white transition-all"
                                    placeholder="e.g. Amaka Eze"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <Phone size={18} />
                                    </div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="pl-11 w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pams-orange/50 focus:bg-white transition-all"
                                        placeholder="e.g. 08012345678"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="pl-11 w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pams-orange/50 focus:bg-white transition-all"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Delivery Address</label>
                            <div className="relative">
                                <div className="absolute top-3.5 left-0 pl-4 flex items-start pointer-events-none text-gray-400">
                                    <MapPin size={18} />
                                </div>
                                <textarea
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows={2}
                                    className="pl-11 w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pams-orange/50 focus:bg-white transition-all resize-none"
                                    placeholder="Full street address for delivery"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="pl-11 w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pams-orange/50 focus:bg-white transition-all"
                                    placeholder="Create a secure password"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-pams-green hover:bg-pams-greenHover text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:-translate-y-1 hover:shadow-xl flex justify-center items-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating Account...
                            </span>
                        ) : (
                            <>
                                Create My Account <ArrowRight size={20} />
                            </>
                        )}
                    </button>

                    <p className="text-center text-sm font-medium text-gray-600 mt-6">
                        Already have an account?{' '}
                        <Link href="/login" className="text-pams-orange hover:text-pams-orangeHover">
                            Log in instead
                        </Link>
                    </p>
                </form>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
                {selectedPkg && selectedPlan ? (
                    <div className="bg-pams-cream rounded-3xl p-8 border border-pams-orange/20 shadow-sm sticky top-28">
                        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-200 pb-4">
                            <PackageIcon size={20} className="text-pams-orange" /> Order Summary
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Selected Package</p>
                                <p className="font-bold text-lg text-pams-green">{selectedPkg.name}</p>
                                <p className="text-sm text-gray-600 mt-1 line-clamp-2">With {selectedPkg.contents.length} food items including {selectedPkg.contents[0]}</p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Payment Plan</p>
                                <div className="flex justify-between items-center text-gray-900 font-bold bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <span>{selectedPlan.planType}</span>
                                    <span className="text-pams-orange text-xl">₦{selectedPlan.amountPerPeriod.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm mt-3 px-2">
                                    <span className="text-gray-500">Duration</span>
                                    <span className="font-medium">{selectedPlan.duration}</span>
                                </div>
                                <div className="flex justify-between text-sm mt-1 px-2">
                                    <span className="text-gray-500">Total payable</span>
                                    <span className="font-medium">₦{selectedPlan.totalCost.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-200 flex items-start gap-3 mt-4">
                                <ShieldCheck size={20} className="text-green-600 shrink-0 mt-0.5" />
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    Your payments are secure. We only dispatch your package to the verified address after your first payment via the dashboard.
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 border-dashed text-center">
                        <PackageIcon size={48} className="mx-auto text-gray-300 mb-3" />
                        <h3 className="font-bold text-gray-900 mb-2">No package selected</h3>
                        <p className="text-sm text-gray-500 mb-6">Create your account first, or browse packages to select one.</p>
                        <Link
                            href="/packages"
                            className="text-sm font-medium text-pams-orange hover:underline"
                        >
                            Browse Packages
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

// Main page component wrapped in Suspense for useSearchParams
export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-white py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Suspense fallback={
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pams-orange"></div>
                    </div>
                }>
                    <RegisterForm />
                </Suspense>
            </div>
        </div>
    );
}
