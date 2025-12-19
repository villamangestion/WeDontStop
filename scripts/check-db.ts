import prisma from "../lib/db";

async function main() {
    console.log("🔍 Starting Database Sanity Check...");

    try {
        console.log("testing connection...");
        await prisma.$connect();
        console.log("✅ Database Connected.");

        console.log("Testing Client Count...");
        const clients = await prisma.client.count();
        console.log(`✅ Clients: ${clients}`);

        console.log("Testing Project Count...");
        const projects = await prisma.project.count();
        console.log(`✅ Projects: ${projects}`);

        console.log("Testing VideoSet Count...");
        // Check if table exists and model assumes CamelCase
        const videosets = await prisma.videoSet.count();
        console.log(`✅ VideoSets: ${videosets}`);

    } catch (error) {
        console.error("❌ Database Check Failed!");
        console.error(error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main();
