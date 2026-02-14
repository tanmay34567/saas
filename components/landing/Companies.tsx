export default function Companies() {
    return (
        <section className="py-12 px-4 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-gray-600 mb-8">Trusted by leading companies</p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
                    {/* TODO: Add actual company logos from Figma */}
                    {['Company 1', 'Company 2', 'Company 3', 'Company 4'].map((company, i) => (
                        <div key={i} className="text-2xl font-bold text-gray-400">
                            {company}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
