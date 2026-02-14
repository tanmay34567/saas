export default function Features() {
    const features = [
        {
            icon: '⚡',
            title: 'Lightning Fast',
            description: 'Built for speed and performance',
        },
        {
            icon: '🔒',
            title: 'Secure',
            description: 'Enterprise-grade security',
        },
        {
            icon: '📊',
            title: 'Analytics',
            description: 'Deep insights into your data',
        },
        {
            icon: '🎨',
            title: 'Customizable',
            description: 'Make it your own',
        },
    ];

    return (
        <section id="features" className="py-20 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Powerful Features
                    </h2>
                    <p className="text-xl text-gray-600">
                        Everything you need to succeed
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-4xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* TODO: Match exact Figma design */}
        </section>
    );
}
