import {PrismaClient} from '@prisma/client'
import bcrypt from 'bcryptjs'
const prisma = new PrismaClient();

export default async function handler(req,res){
  if(req.method === 'POST'){
    const { email, name, password } = req.body;
    const existing = await prisma.user.findUnique({where:{email}});
    if(existing) return res.json({ok:false, error:'User exists'});
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({data:{email,name,password:hash}});
    return res.json({ok:true, user: {id:user.id, email: user.email}});
  }
  res.status(405).end();
}

