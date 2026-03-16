import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Package as PackageIcon, CreditCard, Truck } from "lucide-react";
import { packages } from "@/data/mock";

export default function Home() {
  const featuredPackages = packages.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-pams-cream -z-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-pams-orange/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-pams-green/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <h1 className="text-5xl md:text-6xl font-extrabold text-pams-green leading-tight tracking-tight">
                Eat Well,<br className="hidden md:block" />
                <span className="text-pams-orange">Pay Easy</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                Get quality food packages delivered to you — pay once or spread payments over time with our convenient and flexible plans.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link
                  href="/packages"
                  className="bg-pams-orange hover:bg-pams-orangeHover text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  Browse Packages
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/register"
                  className="bg-white text-pams-green hover:bg-gray-50 border-2 border-pams-green px-8 py-4 rounded-full font-semibold text-lg transition-all hover:-translate-y-1 flex items-center justify-center"
                >
                  Get Started
                </Link>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 text-sm font-medium text-gray-500">
                <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-pams-green" /> Flexible Plans</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-pams-green" /> Fast Delivery</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-pams-green" /> Quality Food</div>
              </div>
            </div>

            <div className="relative mx-auto lg:ml-auto w-full max-w-[550px] aspect-square hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-tr from-pams-orange/20 to-pams-green/20 rounded-full animate-pulse-slow" />
              <div className="absolute inset-4 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000"
                  alt="Assorted food packages"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating Element 1 */}
              <div className="absolute -bottom-6 left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-float">
                <div className="bg-green-100 p-2 rounded-full text-pams-green">
                  <Truck size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Fast Delivery</div>
                  <div className="text-xs text-gray-500">To your doorstep</div>
                </div>
              </div>
              {/* Floating Element 2 */}
              <div className="absolute top-10 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-float delay-150">
                <div className="bg-orange-100 p-2 rounded-full text-pams-orange">
                  <CreditCard size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Buy Now, Pay Later</div>
                  <div className="text-xs text-gray-500">Flexible Installments</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-pams-green mb-4">How PamsFood Works</h2>
            <p className="text-gray-600 text-lg">Getting your food supplies has never been this easy and financially flexible.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-pams-cream rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform group-hover:bg-pams-orange group-hover:text-white text-pams-orange relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pams-green text-white text-sm font-bold flex items-center justify-center border-2 border-white">1</div>
                <CreditCard size={36} className="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-pams-green mb-3">Register</h3>
              <p className="text-gray-600 leading-relaxed">
                Sign up for an account in less than 2 minutes. Fill in your details and standard delivery address.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-pams-cream rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform group-hover:bg-pams-orange group-hover:text-white text-pams-orange relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pams-green text-white text-sm font-bold flex items-center justify-center border-2 border-white">2</div>
                <PackageIcon size={36} className="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-pams-green mb-3">Choose a Package</h3>
              <p className="text-gray-600 leading-relaxed">
                Browse our wide selection of food bundles. Select one and pick a payment plan that works for your budget.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-pams-cream rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform group-hover:bg-pams-orange group-hover:text-white text-pams-orange relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pams-green text-white text-sm font-bold flex items-center justify-center border-2 border-white">3</div>
                <Truck size={36} className="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-pams-green mb-3">Pay & Receive</h3>
              <p className="text-gray-600 leading-relaxed">
                Make your first payment and we will instantly dispatch your food package to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages Section */}
      <section className="py-24 bg-pams-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-pams-green mb-4">Featured Packages</h2>
              <p className="text-gray-600 text-lg">Our most popular bundles hand-picked for your family&apos;s needs.</p>
            </div>
            <Link
              href="/packages"
              className="text-pams-orange font-semibold hover:text-pams-orangeHover flex items-center gap-1 group"
            >
              View All Packages
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => {
              const startPrice = pkg.plans.find((p) => p.planType === "One-Off")?.totalCost || 0;

              return (
                <div key={pkg.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col hover:-translate-y-1">
                  <div className="relative h-56 w-full">
                    <Image
                      src={pkg.image}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-pams-green shadow-sm">
                      Popular
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                      Contains: {pkg.contents.slice(0, 3).join(", ")} {pkg.contents.length > 3 && "and more..."}
                    </p>
                    <div className="mt-auto flex items-end justify-between">
                      <div>
                        <p className="text-xs text-gray-500 font-medium mb-1">Starting from</p>
                        <p className="text-pams-orange font-bold text-xl">
                          ₦{startPrice.toLocaleString()}
                        </p>
                      </div>
                      <Link
                        href={`/packages/${pkg.id}`}
                        className="bg-pams-green hover:bg-pams-greenHover text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial/CTA Section */}
      <section className="py-24 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="absolute -left-20 top-20 w-64 h-64 bg-pams-orange/5 rounded-full blur-3xl -z-10" />
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-pams-green/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-pams-green mb-8">Ready to stress less about food?</h2>
          <p className="text-xl text-gray-600 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of customers who rely on PamsFood for fresh, quality, and affordable food supplies every month.
          </p>
          <Link
            href="/register"
            className="inline-block bg-pams-orange hover:bg-pams-orangeHover text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl"
          >
            Create Your Account Now
          </Link>
        </div>
      </section>
    </div>
  );
}
