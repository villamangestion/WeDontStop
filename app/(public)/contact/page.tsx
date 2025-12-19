import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, MapPin, Instagram } from "lucide-react";
import { Toaster } from "sonner";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 pb-20">
            <Toaster position="top-center" />
            <div className="py-12 border-b border-white/5 mb-12 text-center">
                <span className="text-accent-warm font-bold uppercase tracking-widest text-sm">Get in Touch</span>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mt-4 mb-6">Let&apos;s Create Together</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Ready to elevate your visual identity? Fill out the form below or reach out directly.
                    We usually respond within 24 hours.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                {/* Info Sidebar */}
                <div className="lg:col-span-4 space-y-8 order-2 lg:order-1">
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-6">Contact Info</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-accent-warm mt-1" />
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Email</p>
                                    <a href="mailto:hello@wedontstop.media" className="text-white hover:text-accent-warm transition-colors font-medium">hello@wedontstop.media</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-accent-warm mt-1" />
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Base</p>
                                    <p className="text-white font-medium">Madrid & Ibiza, Spain<br />Available Worldwide</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Instagram className="w-6 h-6 text-accent-warm mt-1" />
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Social</p>
                                    <a href="#" className="text-white hover:text-accent-warm transition-colors font-medium">@wedontstop.media</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="lg:col-span-8 order-1 lg:order-2">
                    <div className="bg-black/40 p-8 md:p-12 rounded-2xl border border-white/5">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
