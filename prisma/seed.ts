import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// create properties
async function main() {
    console.log('Seeding started...')

    await prisma.booking.deleteMany()
    await prisma.unit.deleteMany()
    await prisma.property.deleteMany()

    // create property
  const hotel = await prisma.property.create({
    data: {
      name: 'Barbayiannis',
      type: 'HOTEL',
      address: 'Neromylos, Tragaki',
      description: 'Grandpa',
    },
  })

  await prisma.unit.createMany({
    data: [
        { name: 'A1', type: "SINGLE", basePrice: 75.00, propertyId: hotel.id },
        { name: 'A2', type: "SINGLE", basePrice: 75.00, propertyId: hotel.id },
        { name: 'A3', type: "SINGLE", basePrice: 75.00, propertyId: hotel.id },
        { name: 'A4', type: "DOUBLE", basePrice: 90.00, propertyId: hotel.id },
        { name: 'A5', type: "DOUBLE", basePrice: 90.00, propertyId: hotel.id },
        { name: 'A6', type: "DOUBLE", basePrice: 90.00, propertyId: hotel.id },

        { name: 'B1', type: "SINGLE", basePrice: 85.00, propertyId: hotel.id },
        { name: 'B2', type: "SINGLE", basePrice: 85.00, propertyId: hotel.id },
        { name: 'B3', type: "SINGLE", basePrice: 85.00, propertyId: hotel.id },
        { name: 'B4', type: "SINGLE", basePrice: 85.00, propertyId: hotel.id },
        { name: 'B5', type: "DOUBLE", basePrice: 95.00, propertyId: hotel.id },
        { name: 'B6', type: "DOUBLE", basePrice: 95.00, propertyId: hotel.id },
        { name: 'B7', type: "DOUBLE", basePrice: 95.00, propertyId: hotel.id },

    ],
  })

  const apartments = await prisma.property.create({
    data: {
        name: 'Mysa',
        type: 'APARTMENT',
        address: 'Neromylos, Tragaki',
        description: 'Nature Apartments'
    }
  })

  await prisma.unit.createMany({
    data: [
        
    { name: 'G1', type: "STUDIO", basePrice: 80.00, propertyId: apartments.id },
    { name: 'G2', type: "STUDIO", basePrice: 80.00, propertyId: apartments.id },
    { name: 'M1', type: "STUDIO", basePrice: 80.00, propertyId: apartments.id },
    { name: 'M2', type: "STUDIO", basePrice: 75.00, propertyId: apartments.id },
]
  })

const allUnits = await prisma.unit.findMany()
console.log(`Units in DB: ${allUnits.length}`)

    const a4 = allUnits.find((u: any) => u.name === 'A4')
    const g1 = allUnits.find((u: any) => u.name === 'G1')
    const b5 = allUnits.find((u: any) => u.name === 'B5')

// Debugging: Δες αν βρέθηκαν τα δωμάτια
console.log('Found A4:', !!a4)
console.log('Found G1:', !!g1)
console.log('Found B5:', !!b5)

  // create bookings
  if (a4 && g1 && b5) {

    const getDays = (start: Date, end: Date) => {
        const diff = end.getTime() - start.getTime();
        return Math.ceil(diff / (1000 * 60 * 60 *24));
        };

    const seedTestBookings = [
        {
          guestName: 'John Doe',
          checkIn: new Date(), // today
          checkOut: new Date(new Date().setDate(new Date().getDate() + 3)), // Για 3 μέρες
          unit: a4,
          status: 'CHECKED_IN' as const,
        },
        {
          guestName: 'Maria Papadopoulou',
          checkIn: new Date('2026-07-15'), // summer
          checkOut: new Date('2026-07-22'),
          unit: g1,
          status: 'CONFIRMED' as const,
        },
        {
          guestName: 'Nikos Kazantzakis',
          checkIn: new Date('2026-01-10'), // old
          checkOut: new Date('2026-01-15'),
          unit: b5,
          status: 'CHECKED_OUT' as const,
        }
      ];
    for (const b of seedTestBookings) {
        const days = getDays(b.checkIn, b.checkOut);
        const total = days * Number(b.unit.basePrice);

        await prisma.booking.create({
            data: {
                guestName: b.guestName,
                checkIn: b.checkIn,
                checkOut: b.checkOut,
                unitId: b.unit.id,
                totalPrice: total,
                status: b.status
            }
        })
    }
    }

  console.log('Seeding Done!')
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