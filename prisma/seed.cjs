const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const adminEmail = 'admin@smmm.local'
  const userEmail = 'user@smmm.local'

  const adminPass = await bcrypt.hash('admin123', 10)
  const userPass = await bcrypt.hash('user123', 10)

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, name: 'Admin', role: 'ADMIN', hashedPassword: adminPass },
  })

  const user = await prisma.user.upsert({
    where: { email: userEmail },
    update: {},
    create: { email: userEmail, name: 'Mükellef', role: 'MUKELLEF', hashedPassword: userPass },
  })

  await prisma.mukellef.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      taxId: '1234567890',
      companyName: 'Örnek Ltd.',
      phone: '555-000-0000',
      address: 'İstanbul',
    },
  })

  await prisma.duyuru.create({
    data: {
      title: 'Hoş geldiniz',
      content: 'Sisteme hoş geldiniz',
      publishedByUserId: admin.id,
    },
  })

  console.log('Seed tamamlandı: admin ve mükellef oluşturuldu.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })