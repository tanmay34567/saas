export default function Support() {
    return (
        <section className="py-20 px-4 bg-blue-50">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    We're Here to Guide You
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                    24/7 support from our dedicated team
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="text-center">
                        <div className="text-5xl mb-4">📧</div>
                        <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
                        <p className="text-gray-600">support@example.com</p>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl mb-4">💬</div>
                        <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                        <p className="text-gray-600">Available 24/7</p>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl mb-4">📚</div>
                        <h3 className="font-semibold text-gray-900 mb-2">Documentation</h3>
                        <p className="text-gray-600">Comprehensive guides</p>
                    </div>
                </div>
            </div>

            {/* TODO: Match exact Figma design */}
        </section>
    );
}
