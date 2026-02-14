export default function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20 px-4">
            <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                    Build Amazing SaaS Products
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-blue-100">
                    The all-in-one platform for modern businesses
                </p>
                <div className="flex gap-4 justify-center">
                    <a
                        href="/signup"
                        className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        Get Started Free
                    </a>
                    <a
                        href="#features"
                        className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                    >
                        Learn More
                    </a>
                </div>
            </div>

            {/* TODO: Match exact Figma design - spacing, colors, typography, images */}
        </section>
    );
}
