import { PrismaClient } from '../generated/prisma/client'
import dotenv from 'dotenv'

dotenv.config()

const prisma = new PrismaClient()

// Fungsi utama untuk seeding
async function main() {
  console.log('Start seeding') // untuk debug/cek running di terminal

  // Hapus semua data lama
  await prisma.order.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.restaurant.deleteMany()

  // Reset auto-increment ID
  await prisma.$executeRawUnsafe('ALTER SEQUENCE customer_id_seq RESTART WITH 1')
  await prisma.$executeRawUnsafe('ALTER SEQUENCE restaurant_id_seq RESTART WITH 1')
  await prisma.$executeRawUnsafe('ALTER SEQUENCE order_id_seq RESTART WITH 1')

  // Dummy customer
  const customer1 = await prisma.customer.create({
    data: { name: 'Weasel', phone: '081944445555' }
  })
  const customer2 = await prisma.customer.create({
    data: { name: 'Adit', phone: '081966667777' }
  })
  const customer3 = await prisma.customer.create({
    data: { name: 'Samson', phone: '081988889999' }
  })

  // Dummy restaurant
  const restaurant1 = await prisma.restaurant.create({
    data: { name: 'Mac Dono', description: 'Jualan ayam goyeng', is_open: true }
  })
  const restaurant2 = await prisma.restaurant.create({
    data: { name: 'Pizza Hat', description: 'Sedia aneka jenis Pizza', is_open: true }
  })
  const restaurant3 = await prisma.restaurant.create({
    data: { name: 'Nasi Padang Lontar', description: 'Nasi padang yang padangnya menerangi malam', is_open: false }
  })

  // Dummy order
  await prisma.order.create({
    data: { customer_id: customer1.id, restaurant_id: restaurant2.id, amount: 5 }
  })
  await prisma.order.create({
    data: { customer_id: customer2.id, restaurant_id: restaurant3.id, amount: 3 }
  })
  await prisma.order.create({
    data: { customer_id: customer3.id, restaurant_id: restaurant1.id, amount: 1 }
  })
  await prisma.order.create({
    data: { customer_id: customer1.id, restaurant_id: restaurant3.id, amount: 2 }
  })
  await prisma.order.create({
    data: { customer_id: customer2.id, restaurant_id: restaurant2.id, amount: 3 }
  })

  console.log('Seeding complete') // untuk debug/cek running di terminal
}

// Run main functionnya, error handling, disconnect database
main()
  .catch((e) => {
    console.error('Error seeding:', e) // untuk debug/cek error
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
