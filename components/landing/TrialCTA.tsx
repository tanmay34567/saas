export default function TrialCTA() {
    return (
        <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-4">
                    Start Your Free Trial Today
                </h2>
                <p className="text-xl mb-8 text-purple-100">
                    No credit card required. Cancel anytime.
                </p>
                <a
                    href="/signup"
                    className="inline-block px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                >
                    Get Started Free
                </a>
            </div>

            {/* TODO: Match exact Figma design */}
        </section>
    );
}
