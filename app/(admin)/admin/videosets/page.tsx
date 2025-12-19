import prisma from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { Trash, Plus } from "lucide-react";
import { deleteVideoSet } from "@/lib/actions/videosets";

export default async function AdminVideoSetsPage() {
    const videosets = await prisma.videoSet.findMany({ orderBy: { createdAt: "desc" } });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Videosets</h1>
                <Button asChild className="bg-white text-black hover:bg-gray-200"><Link href="/admin/videosets/new"><Plus className="mr-2 h-4 w-4" /> New Videoset</Link></Button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Title</TableHead>
                            <TableHead className="text-gray-400">Artist</TableHead>
                            <TableHead className="text-gray-400">Event</TableHead>
                            <TableHead className="text-right text-gray-400">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {videosets.map(v => (
                            <TableRow key={v.id} className="border-white/10 hover:bg-white/5">
                                <TableCell className="font-medium text-white">{v.title}</TableCell>
                                <TableCell className="text-gray-400">{v.artistName}</TableCell>
                                <TableCell className="text-gray-400">{v.eventName}</TableCell>
                                <TableCell className="text-right">
                                    <form action={async () => {
                                        "use server";
                                        await deleteVideoSet(v.id);
                                    }}>
                                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 hover:bg-red-900/20">
                                            <Trash size={16} />
                                        </Button>
                                    </form>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
