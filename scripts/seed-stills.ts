import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding Stills...");

    // cleanup
    await prisma.still.deleteMany();
    await prisma.tag.deleteMany({ where: { category: "STILL" } });

    // Tags
    const tags = ["Crowd", "Booth", "Portrait", "Lights", "Backstage", "Details", "Pyro"];
    const tagObjs = await Promise.all(tags.map(name =>
        prisma.tag.create({
            data: {
                name,
                slug: name.toLowerCase(),
                category: "STILL"
            }
        })
    ));

    const cities = ["Ibiza", "Berlin", "London", "Miami", "Tulum", "Barcelona"];
    const venues = ["DC10", "Berghain", "Printworks", "Space", "Zamna", "Razzmatazz"];

    // Create 24 Stills
    for (let i = 1; i <= 24; i++) {
        const isFeatured = i <= 6;
        const city = cities[Math.floor(Math.random() * cities.length)];
        const venue = venues[Math.floor(Math.random() * venues.length)];
        // Cycle through 12 placeholder images
        const imageIndex = ((i - 1) % 12) + 1;

        // Random tags (1-2 per still)
        const randomTags = tagObjs.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 2) + 1);

        await prisma.still.create({
            data: {
                title: `Shot ${i} @ ${venue}`,
                slug: `still-${i}-${Date.now()}`,
                venue,
                city,
                eventName: `${venue} Opening`,
                shotAt: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
                featured: isFeatured,
                instagramUrl: "https://instagram.com/wedontstop",
                media: {
                    create: {
                        type: "IMAGE",
                        url: `/placeholders/stills/${imageIndex}.jpg`,
                        altText: `Event photo at ${venue}`,
                        width: 1080,
                        height: i % 3 === 0 ? 1920 : 1350, // Mix of 9:16 and 4:5
                    }
                },
                tags: {
                    connect: randomTags.map(t => ({ id: t.id }))
                }
            }
        });
        process.stdout.write(".");
    }

    console.log("\n✅ Stills Seeded!");
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
