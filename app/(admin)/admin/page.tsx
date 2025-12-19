import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default async function AdminDashboard() {
    const [projectCount, clientCount, videoSetCount, stillCount, leads] = await Promise.all([
        prisma.project.count(),
        prisma.client.count(),
        prisma.videoSet.count(),
        prisma.still.count(),
        prisma.lead.findMany({
            orderBy: { createdAt: "desc" },
            take: 5
        })
    ]);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard title="Projects" value={projectCount} />
                <StatCard title="Clients" value={clientCount} />
                <StatCard title="Videosets" value={videoSetCount} />
                <StatCard title="Stills" value={stillCount} />
            </div>

            {/* Recent Leads */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Recent Leads</h2>
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Name</TableHead>
                            <TableHead className="text-gray-400">Email</TableHead>
                            <TableHead className="text-gray-400">Type</TableHead>
                            <TableHead className="text-gray-400">Status</TableHead>
                            <TableHead className="text-gray-400">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leads.map(lead => (
                            <TableRow key={lead.id} className="border-white/10 hover:bg-white/5">
                                <TableCell className="font-medium text-white">{lead.name}</TableCell>
                                <TableCell className="text-gray-400">{lead.email}</TableCell>
                                <TableCell className="text-gray-400">{lead.eventType || "-"}</TableCell>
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

function StatCard({ title, value }: { title: string, value: number }) {
    return (
        <Card className="bg-white/5 border-white/10 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
            </CardContent>
        </Card>
    )
}
