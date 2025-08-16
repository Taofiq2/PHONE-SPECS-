const fs = require('fs');
const parse = require('csv-parse/lib/sync');
const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

async function main(){
  const csv = fs.readFileSync(process.argv[2] || 'phones.csv', 'utf8');
  const rows = parse(csv, {columns:true, skip_empty_lines:true});
  for(const r of rows){
    await prisma.phone.upsert({
      where: {slug: r.slug},
      update: {},
      create: {
        slug: r.slug,
        brand: r.brand,
        model: r.model,
        price: r.price ? parseInt(r.price,10) : null,
        displaySize: r.displaySize ? parseFloat(r.displaySize) : null,
        displayType: r.displayType,
        ram: r.ram ? parseInt(r.ram,10) : null,
        storage: r.storage ? parseInt(r.storage,10) : null,
        battery: r.battery ? parseInt(r.battery,10) : null,
        cpu: r.cpu,
        gpu: r.gpu,
        mainCamera: r.mainCamera,
        selfieCamera: r.selfieCamera,
        os: r.os,
        score: r.score ? parseFloat(r.score) : null,
      }
    });
  }
  console.log('Import done');
}

main().catch(e=>{console.error(e); process.exit(1);} ).finally(()=>prisma.$disconnect());

