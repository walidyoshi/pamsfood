"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { packages } from "@/data/mock";
import { CheckCircle, ArrowRight, Package as PackageIcon } from "lucide-react";

function WelcomeContent() {
    const searchParams = useSearchParams();
    const name = searchParams.get("name") || "there";
    const pkgId = searchParams.get("pkg");
    const planId = searchParams.get("plan");

    const selectedPkg = packages.find(p => p.id === pkgId);
    const selectedPlan = selectedPkg?.plans.find(p => p.id === planId);

    return (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-12 mb-24">
            <div className="bg-pams-green p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div className="relative z-10">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg text-pams-green">
                        <CheckCircle size={40} />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                        Welcome to PamsFood, {name}! 🎉
                    </h1>
                    <p className="text-green-50 text-lg font-medium max-w-lg mx-auto">
                        Your account has been successfully created. We&apos;re thrilled to have you onboard.
                    </p>
                </div>
            </div>

            <div className="p-8 md:p-12">
                {selectedPkg && selectedPlan ? (
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <PackageIcon size={24} className="text-pams-orange" /> Your Selected Package
                        </h2>

                        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 flex flex-col md:flex-row gap-8 items-start mb-10">
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">Package Name</p>
                                <p className="text-2xl font-bold text-gray-900 mb-6">{selectedPkg.name}</p>

                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">Payment Plan</p>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-pams-orange/10 text-pams-orange px-3 py-1 rounded-full font-bold text-sm">
                                        {selectedPlan.planType}
                                    </span>
                                    <span className="font-medium text-gray-700">for {selectedPlan.duration}</span>
                                </div>
                            </div>

                            <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full md:w-auto text-center md:text-left">
                                <p className="text-sm font-medium text-gray-500 mb-2">Total Amount Payable</p>
                                <p className="text-3xl font-extrabold text-pams-green mb-4">₦{selectedPlan.totalCost.toLocaleString()}</p>

                                <div className="bg-yellow-50 text-yellow-800 text-sm px-4 py-3 rounded-lg flex items-start gap-2 text-left">
                                    <div className="shrink-0 mt-0.5">⚠️</div>
                                    <p>Your package will be prepared and shipped after your first payment of <strong>₦{selectedPlan.amountPerPeriod.toLocaleString()}</strong>.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/dashboard"
                                className="bg-pams-orange hover:bg-pams-orangeHover text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                Go to My Dashboard <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">You&apos;re all set!</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Head over to your dashboard to complete your profile or browse our wide selection of food packages.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/dashboard"
                                className="bg-pams-orange hover:bg-pams-orangeHover text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                Go to My Dashboard <ArrowRight size={20} />
                            </Link>
                            <Link
                                href="/packages"
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
                            >
                                Browse Packages
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function WelcomePage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-10 px-4 sm:px-6 lg:px-8">
            <Suspense fallback={
                <div className="flex justify-center items-center h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pams-orange"></div>
                </div>
            }>
                <WelcomeContent />
            </Suspense>
        </div>
    );
}
