import prisma from "@/lib/db";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default async function AdminLeadsPage() {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Leads</h1>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Name</TableHead>
                            <TableHead className="text-gray-400">Email</TableHead>
                            <TableHead className="text-gray-400">Company</TableHead>
                            <TableHead className="text-gray-400">Type</TableHead>
                            <TableHead className="text-gray-400">Budget</TableHead>
                            <TableHead className="text-gray-400 w-1/3">Message</TableHead>
                            <TableHead className="text-gray-400">Status</TableHead>
                            <TableHead className="text-gray-400">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leads.map(lead => (
                            <TableRow key={lead.id} className="border-white/10 hover:bg-white/5">
                                <TableCell className="font-medium text-white">{lead.name}</TableCell>
                                <TableCell className="text-gray-400">{lead.email}</TableCell>
                                <TableCell className="text-gray-400">{lead.company || "-"}</TableCell>
                                <TableCell className="text-gray-400">{lead.eventType || "-"}</TableCell>
                                <TableCell className="text-gray-400">{lead.budgetRange || "-"}</TableCell>
                                <TableCell className="text-gray-400 text-xs truncate max-w-xs">{lead.message}</TableCell>
                                <TableCell>
                                    <Badge variant={lead.status === 'NEW' ? 'default' : 'secondary'}>
                                        {lead.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-gray-400">
                                    {new Date(lead.createdAt).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
