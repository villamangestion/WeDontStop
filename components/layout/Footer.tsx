import Link from "next/link";

export function Footer() {

    return (
        <footer className="border-t border-white/5 bg-black/40 text-gray-400 py-16 backdrop-blur-lg">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-2 space-y-4">
                    <Link href="/" className="text-2xl font-heading font-black tracking-tighter text-white">WEDONTSTOP</Link>
                    <p className="text-sm max-w-sm leading-relaxed text-gray-500">
                        Capturing the raw energy of electronic music culture globally.
                        <br />From the warehouse to the mainstage.
                    </p>
                </div>

                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs">Explore</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/work" className="hover:text-accent-warm transition-colors">Work</Link></li>
                        <li><Link href="/videosets" className="hover:text-accent-warm transition-colors">Videosets</Link></li>
                        <li><Link href="/stills" className="hover:text-accent-warm transition-colors">Stills</Link></li>
                        <li><Link href="/about" className="hover:text-accent-warm transition-colors">About</Link></li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs">Connect</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/contact" className="hover:text-accent-warm transition-colors">Book a Shoot</Link></li>
                        <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-accent-warm transition-colors">Instagram</a></li>
                        <li><a href="mailto:hello@wedontstop.media" className="hover:text-accent-warm transition-colors">Email</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                <p>&copy; {new Date().getFullYear()} WEDONTSTOP Media. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-gray-400">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-gray-400">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
