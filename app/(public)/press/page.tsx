import { getPressAssets } from "@/lib/repositories/press-repo";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import Link from "next/link";

export default async function PressPage() {
    const assets = await getPressAssets();

    return (
        <div className="container mx-auto px-4 pb-20">
            <div className="py-12 border-b border-white/5 mb-12">
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-2">Press Kit</h1>
                <p className="text-muted-foreground">Resources for promoters and media partners.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Showreel</h2>
                    <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                        {/* Highlight Reel Embed Placeholder */}
                        <div className="w-full h-full flex items-center justify-center bg-gray-900 text-gray-500">
                            <p>Highlight Reel Embed (YouTube)</p>
                        </div>
                    </div>
                    <p className="text-muted-foreground text-sm mt-4">
                        Embed this reel on your event page to showcase our previous work.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Downloads</h2>
                    <div className="space-y-4">
                        {assets.length === 0 ? (
                            <div className="p-4 border border-white/5 rounded-lg text-muted-foreground">
                                No press assets available at the moment.
                            </div>
                        ) : (
                            assets.map(asset => (
                                <div key={asset.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-black rounded-lg">
                                            <FileText className="text-accent-warm w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold">{asset.title}</h3>
                                            <p className="text-xs text-muted-foreground">{asset.type} • {asset.description}</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={asset.url} target="_blank"><Download className="w-4 h-4 mr-2" /> Download</Link>
                                    </Button>
                                </div>
                            ))
                        )}

                        {/* Static Fallback for Demo */}
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-black rounded-lg">
                                    <FileText className="text-accent-warm w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold">WEDONTSTOP Logo Pack</h3>
                                    <p className="text-xs text-muted-foreground">ZIP • Vector & PNG logos</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm" className="pointer-events-none opacity-50">
                                <Download className="w-4 h-4 mr-2" /> Download
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
