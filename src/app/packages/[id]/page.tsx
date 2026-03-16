"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { packages } from "@/data/mock";
import { ArrowLeft, Check, Package as PackageIcon, ShieldCheck, Clock, CreditCard } from "lucide-react";
import clsx from "clsx";

export default function PackageDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const pkg = packages.find((p) => p.id === params.id);

    // default to first plan
    const [selectedPlanId, setSelectedPlanId] = useState(pkg?.plans[0]?.id || "");

    if (!pkg) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <PackageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Package not found</h1>
                    <p className="text-gray-500 mb-6">The food package you are looking for doesn&apos;t exist or has been removed.</p>
                    <Link
                        href="/packages"
                        className="inline-flex items-center text-white bg-pams-orange hover:bg-pams-orangeHover px-6 py-3 rounded-xl font-medium transition-colors"
                    >
                        <ArrowLeft size={18} className="mr-2" />
                        Return to Packages
                    </Link>
                </div>
            </div>
        );
    }

    const selectedPlan = pkg.plans.find((p) => p.id === selectedPlanId);

    const handleJoinPlan = () => {
        // encode selection in URL to pass to register
        router.push(`/register?pkg=${pkg.id}&plan=${selectedPlanId}`);
    };

    return (
        <div className="bg-gray-50 min-h-screen pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                    href="/packages"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-pams-orange transition-colors mb-8 group"
                >
                    <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to all Packages
                </Link>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Left: Image & Details */}
                        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-100">
                            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden mb-8 shadow-inner">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    priority
                                />
                            </div>

                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                                {pkg.name}
                            </h1>

                            <div className="flex items-center gap-4 mb-8 text-sm text-gray-500 font-medium">
                                <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full">
                                    <ShieldCheck size={16} /> Guaranteed Fresh
                                </div>
                                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                                    <Clock size={16} /> 24h Delivery
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-pams-green mb-4 flex items-center gap-2">
                                    <PackageIcon size={20} />
                                    What&apos;s Inside
                                </h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {pkg.contents.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <div className="mt-0.5 bg-pams-orange/10 p-1 rounded-full text-pams-orange shrink-0">
                                                <Check size={14} strokeWidth={3} />
                                            </div>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right: Payment Plans */}
                        <div className="p-8 lg:p-12 bg-gray-50/50">
                            <div className="flex items-center gap-3 mb-8">
                                <CreditCard size={28} className="text-pams-orange" />
                                <h2 className="text-2xl font-bold text-gray-900">Choose a Payment Plan</h2>
                            </div>

                            <p className="text-gray-600 mb-8">
                                Select a payment option that works best for your budget. Your package will be prepared and shipped upon your first payment.
                            </p>

                            <div className="space-y-4 mb-10">
                                {pkg.plans.map((plan) => (
                                    <button
                                        key={plan.id}
                                        onClick={() => setSelectedPlanId(plan.id)}
                                        className={clsx(
                                            "w-full text-left p-6 rounded-2xl transition-all border-2 relative overflow-hidden",
                                            selectedPlanId === plan.id
                                                ? "border-pams-orange bg-pams-orange/5 shadow-md"
                                                : "border-gray-200 bg-white hover:border-pams-orange/30 hover:bg-gray-50"
                                        )}
                                    >
                                        {selectedPlanId === plan.id && (
                                            <div className="absolute top-0 right-0 bg-pams-orange text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                                Selected
                                            </div>
                                        )}
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="text-lg font-bold text-gray-900">{plan.planType}</h4>
                                            <span className="text-xl font-extrabold text-pams-orange">
                                                ₦{plan.amountPerPeriod.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-end text-sm">
                                            <p className="text-gray-500 font-medium">Duration: {plan.duration}</p>
                                            <p className="text-gray-600">
                                                Total: <span className="font-bold text-gray-900">₦{plan.totalCost.toLocaleString()}</span>
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Order Summary Box */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
                                <h4 className="font-bold text-gray-900 mb-4 border-b pb-3">Order Summary</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Package:</span>
                                        <span className="font-medium text-gray-900">{pkg.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Plan type:</span>
                                        <span className="font-medium text-gray-900">{selectedPlan?.planType}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Total payable:</span>
                                        <span className="font-medium text-gray-900">₦{selectedPlan?.totalCost.toLocaleString()}</span>
                                    </div>
                                    <div className="border-t pt-3 mt-3 flex justify-between items-center">
                                        <span className="font-bold text-gray-900">Amount due today:</span>
                                        <span className="text-2xl font-extrabold text-pams-orange">
                                            ₦{selectedPlan?.amountPerPeriod.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleJoinPlan}
                                className="w-full bg-pams-green hover:bg-pams-greenHover text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:-translate-y-1 hover:shadow-xl"
                            >
                                Join This Plan
                            </button>
                            <p className="text-center text-xs text-gray-400 mt-4">
                                By joining, you agree to our Terms of Service.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
