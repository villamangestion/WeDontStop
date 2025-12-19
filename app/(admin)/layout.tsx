import { auth, signOut } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Film,
    Users,
    Image as ImageIcon,
    LogOut,
    PlaySquare,
    Tags,
    FileText,
    MessageSquare
} from "lucide-react";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    return (
        <div className="flex min-h-screen bg-black text-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 p-6 fixed h-full overflow-y-auto">
                <Link href="/admin" className="block text-xl font-heading font-bold mb-10">
                    WDS<span className="text-accent-warm">.</span> Admin
                </Link>

                <nav className="space-y-2">
                    <NavLink href="/admin" icon={<LayoutDashboard size={18} />} label="Dashboard" />

                    <div className="pt-4 pb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Content</div>
                    <NavLink href="/admin/projects" icon={<Film size={18} />} label="Projects" />
                    <NavLink href="/admin/clients" icon={<Users size={18} />} label="Clients" />
                    <NavLink href="/admin/videosets" icon={<PlaySquare size={18} />} label="Videosets" />
                    <NavLink href="/admin/stills" icon={<ImageIcon size={18} />} label="Stills" />
                    <NavLink href="/admin/tags" icon={<Tags size={18} />} label="Tags" />
                    <NavLink href="/admin/press" icon={<FileText size={18} />} label="Press Kit" />

                    <div className="pt-4 pb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Inbox</div>
                    <NavLink href="/admin/leads" icon={<MessageSquare size={18} />} label="Leads" />
                </nav>

                <div className="absolute bottom-6 left-6 right-6">
                    <form action={async () => {
                        "use server";
                        await signOut();
                    }}>
                        <Button variant="outline" className="w-full justify-start text-red-400 border-red-900/50 hover:bg-red-900/20">
                            <LogOut className="mr-2 h-4 w-4" /> Sign Out
                        </Button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
            {icon}
            <span>{label}</span>
        </Link>
    )
}
