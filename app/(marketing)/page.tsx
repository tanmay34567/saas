import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import Companies from '@/components/landing/Companies';
import TrialCTA from '@/components/landing/TrialCTA';
import Contact from '@/components/landing/Contact';
import Support from '@/components/landing/Support';
import Footer from '@/components/landing/Footer';

export default function LandingPage() {
    return (
        <main>
            <Hero />
            <Companies />
            <Features />
            <TrialCTA />
            <Support />
            <Contact />
            <Footer />
        </main>
    );
}
