import Link from "next/link";
import Image from "next/image";
import { packages } from "@/data/mock";
import { ArrowLeft, Package as PackageIcon } from "lucide-react";

export const metadata = {
    title: "Packages | PamsFood",
    description: "Browse our curated food packages with flexible payment plans.",
};

export default function PackagesPage() {
    return (
        <div className="bg-gray-50 min-h-screen pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-pams-orange transition-colors mb-6 group">
                        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-pams-green tracking-tight mb-4 flex items-center gap-4">
                        <PackageIcon size={40} className="text-pams-orange hidden sm:block" />
                        Available Packages
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        Choose from our curated selection of high-quality food bundles. From small essential kits to full family month-makers, there&apos;s a package for every budget and lifestyle.
                    </p>
                </div>

                {/* Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {packages.map((pkg) => {
                        const startPrice = pkg.plans.find((p) => p.planType === "One-Off")?.totalCost || 0;

                        return (
                            <div key={pkg.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group hover:-translate-y-1 border border-gray-100">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={pkg.image}
                                        alt={pkg.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-pams-orange transition-colors">{pkg.name}</h3>
                                    <div className="mb-6 flex-grow">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Package Contents:</p>
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc pl-4 marker:text-pams-orange/50">
                                            {pkg.contents.slice(0, 4).map((item, idx) => (
                                                <li key={idx} className="truncate">{item}</li>
                                            ))}
                                            {pkg.contents.length > 4 && (
                                                <li className="text-pams-orange font-medium mt-1">
                                                    + {pkg.contents.length - 4} more items
                                                </li>
                                            )}
                                        </ul>
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-end justify-between">
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium mb-1">Starting from</p>
                                            <p className="text-pams-orange font-bold text-xl">
                                                ₦{startPrice.toLocaleString()}
                                            </p>
                                        </div>
                                        <Link
                                            href={`/packages/${pkg.id}`}
                                            className="bg-pams-green/10 hover:bg-pams-green text-pams-green hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                                        >
                                            Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
