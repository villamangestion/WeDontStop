import prisma from "@/lib/db";

export async function getPressAssets() {
    return prisma.pressAsset.findMany({
        orderBy: { createdAt: "desc" },
    });
}
