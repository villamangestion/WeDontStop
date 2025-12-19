import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting seed...')

    // 1. Clean DB
    await prisma.tag.deleteMany()
    await prisma.still.deleteMany()
    await prisma.videoSet.deleteMany()
    await prisma.project.deleteMany()
    await prisma.client.deleteMany()
    await prisma.user.deleteMany()
    await prisma.media.deleteMany()

    // 2. Admin User
    const passwordHash = await bcrypt.hash('admin123', 10)
    const admin = await prisma.user.create({
        data: {
            email: 'admin@wedontstop.media',
            passwordHash,
            role: 'ADMIN',
        },
    })
    console.log('👤 Admin created:', admin.email)

    // 3. Tags
    const tags = await Promise.all([
        prisma.tag.create({ data: { name: 'Aftermovie', slug: 'aftermovie', category: 'PROJECT' } }),
        prisma.tag.create({ data: { name: 'Promo', slug: 'promo', category: 'PROJECT' } }),
        prisma.tag.create({ data: { name: 'Festival', slug: 'festival', category: 'GENERIC' } }),
        prisma.tag.create({ data: { name: 'Techno', slug: 'techno', category: 'GENERIC' } }),
        prisma.tag.create({ data: { name: 'House', slug: 'house', category: 'GENERIC' } }),
        prisma.tag.create({ data: { name: 'Portrait', slug: 'portrait', category: 'STILL' } }),
        prisma.tag.create({ data: { name: 'Crowd', slug: 'crowd', category: 'STILL' } }),
        prisma.tag.create({ data: { name: 'B&W', slug: 'bw', category: 'STILL' } }),
    ])

    // 4. Clients (Premium Seed)
    const logoMedia = await prisma.media.create({
        data: { type: 'IMAGE', url: '/placeholders/client-logo.png', altText: 'Client Logo' }
    });

    // For artists, we might want a "cover" look, but we'll reuse project cover for now if needed, 
    // or just use logo as placeholder for both.
    const artistCoverMedia = await prisma.media.create({
        data: { type: 'IMAGE', url: '/placeholders/project-cover.jpg', altText: 'Artist Cover' }
    });

    const artists = [
        {
            name: 'Jamie Jones',
            bio: 'Renowned DJ and producer, head of Hot Creations and founder of the Paradise event series.',
            location: 'Ibiza / London',
            insta: 'https://instagram.com/jamiejonesmusic'
        },
        {
            name: 'Marco Carola',
            bio: 'Global techno ambassador and Music On front-man.',
            location: 'Napoli / Ibiza',
            insta: 'https://instagram.com/marcocarola'
        },
        {
            name: 'The Martinez Brothers',
            bio: 'House music duo from the Bronx, key residents at Circoloco.',
            location: 'New York / Ibiza',
            insta: 'https://instagram.com/themartinezbros'
        },
        {
            name: 'Michael Bibi',
            bio: 'Solid Grooves founder and tech-house sensation.',
            location: 'London',
            insta: 'https://instagram.com/michael_bibi'
        },
        {
            name: 'Paco Osuna',
            bio: 'Spanish techno legend and NOW HERE resident.',
            location: 'Barcelona',
            insta: 'https://instagram.com/pacoosuna'
        },
        {
            name: 'Vintage Culture',
            bio: 'Brazilian superstar DJ dominating the global house scene.',
            location: 'Brazil',
            insta: 'https://instagram.com/vintageculture'
        }
    ];

    const brands = [
        { name: 'Elrow', location: 'Barcelona' },
        { name: 'Circoloco', location: 'Ibiza' },
        { name: 'Music On', location: 'Ibiza' },
        { name: 'Amnesia', location: 'Ibiza' },
        { name: 'Ushuaïa', location: 'Ibiza' },
        { name: 'Space Miami', location: 'Miami' },
        { name: 'Awakenings', location: 'Netherlands' }
    ];

    const dbClients = [];

    // Seed Artists
    for (const [i, art] of artists.entries()) {
        const c = await prisma.client.create({
            data: {
                name: art.name,
                displayName: art.name,
                slug: art.name.toLowerCase().replace(/ /g, '-'),
                type: 'ARTIST',
                shortBio: art.bio,
                location: art.location,
                instagramUrl: art.insta,
                logoMediaId: logoMedia.id,
                coverMediaId: artistCoverMedia.id, // Artists get cover for detail page
                featured: i < 4,
                priority: 10 - i,
            }
        });
        dbClients.push(c);
    }

    // Seed Brands
    for (const [i, br] of brands.entries()) {
        const c = await prisma.client.create({
            data: {
                name: br.name,
                displayName: br.name,
                slug: br.name.toLowerCase().replace(/ /g, '-').replace(/ï/g, 'i'),
                type: 'BRAND',
                location: br.location,
                logoMediaId: logoMedia.id,
                featured: i < 5,
                priority: 5 - i,
            }
        });
        dbClients.push(c);
    }

    console.log(`🏢 Created ${dbClients.length} premium clients`);

    // 5. Projects (Link to new clients)
    const coverMedia = await prisma.media.create({
        data: {
            type: 'IMAGE',
            url: '/placeholders/project-cover.jpg',
            width: 1920,
            height: 1080,
            altText: 'Project Cover'
        }
    })

    await prisma.project.create({
        data: {
            title: 'Elrow Town London 2024',
            slug: 'elrow-town-2024',
            type: 'VIDEO',
            year: 2024,
            city: 'London',
            country: 'UK',
            roles: JSON.stringify(['Filming', 'Editing']),
            featured: true,
            description: 'Full coverage of the full Technicolor experience.',
            clientId: dbClients.find(c => c.name === 'Elrow')?.id,
            coverMediaId: coverMedia.id,
            tags: { connect: [{ id: tags[0].id }, { id: tags[2].id }] }
        }
    })

    await prisma.project.create({
        data: {
            title: 'Music On Opening 2024',
            slug: 'music-on-opening-2024',
            type: 'MIXED',
            year: 2024,
            city: 'Ibiza',
            country: 'Spain',
            roles: JSON.stringify(['Photo', 'Video']),
            featured: true,
            description: 'Marco Carola returning to Pacha.',
            clientId: dbClients.find(c => c.name === 'Music On')?.id,
            coverMediaId: coverMedia.id,
            tags: { connect: [{ id: tags[3].id }] }
        }
    })

    await prisma.project.create({
        data: {
            title: 'Paradise at Amnesia',
            slug: 'paradise-amnesia-2023',
            type: 'VIDEO',
            year: 2023,
            city: 'Ibiza',
            country: 'Spain',
            roles: JSON.stringify(['Recap']),
            featured: true,
            description: 'Jamie Jones and friends.',
            clientId: dbClients.find(c => c.name === 'Jamie Jones')?.id, // Link to Artist
            coverMediaId: coverMedia.id,
            tags: { connect: [{ id: tags[4].id }] }
        }
    })

    console.log('🎬 Created projects')

    // 6. VideoSets (Link to new artists if useful, logic not strictly enforced in schema yet but good for verify)
    const youtubeIds = ['M7lc1UVf-VE', 'dQw4w9WgXcQ', '5qap5aO4i9A']

    for (let i = 0; i < 8; i++) {
        await prisma.videoSet.create({
            data: {
                title: `DJ Set ${i + 1} @ Club`,
                slug: `dj-set-${i + 1}`,
                youtubeUrl: `https://www.youtube.com/watch?v=${youtubeIds[i % 3]}`,
                youtubeId: youtubeIds[i % 3],
                artistName: artists[i % artists.length]?.name || `Artist ${i + 1}`, // Match seeded artist names
                featured: i < 3,
                tags: { connect: [{ id: tags[3].id }] }
            }
        })
    }
    console.log('🎥 Created VideoSets')

    // 7. Stills
    const stillMedia = await prisma.media.create({
        data: {
            type: 'IMAGE',
            url: '/placeholders/still.jpg',
            width: 1080,
            height: 1350, // Portrait
            altText: 'Still Image'
        }
    })

    for (let i = 0; i < 12; i++) {
        await prisma.still.create({
            data: {
                slug: `still-${i}`,
                mediaId: stillMedia.id, // Reuse same media for mock
                featured: true,
                instagramUrl: 'https://instagram.com/wedontstop',
                tags: { connect: [{ id: tags[5].id }] }
            }
        })
    }
    console.log('📸 Created Stills')

    console.log('✅ Seed finished successfully')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
