const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main(){
  const password = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@smartspec.local' },
    update: {},
    create: {
      email: 'admin@smartspec.local',
      name: 'Admin',
      password,
      isAdmin: true
    }
  });
  await prisma.phone.upsert({
    where: { slug: 'example-1' },
    update: {},
    create: {
      slug: 'example-1',
      brand: 'ExampleCorp',
      model: 'X1 Pro',
      releaseDate: new Date('2024-08-01'),
      price: 349,
      displaySize: 6.5,
      displayType: 'AMOLED',
      ram: 8,
      storage: 256,
      battery: 4500,
      cpu: 'Octa-core 3.0GHz',
      gpu: 'Mali-G78',
      mainCamera: '108MP + 8MP + 2MP',
      selfieCamera: '32MP',
      os: 'Android 14',
      score: 8.6,
      description: 'Example flagship with strong battery and camera.'
    }
  });
  console.log('Seed completed');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());

