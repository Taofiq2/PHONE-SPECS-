import {PrismaClient} from '@prisma/client'
import { getSession } from 'next-auth/react'
const prisma = new PrismaClient();

export default async function handler(req,res){
  if(req.method === 'POST'){
    const session = await getSession({ req });
    if(!session) return res.status(401).json({error:'Not authenticated'});
    const { title, content, rating, phoneId } = req.body;
    const review = await prisma.review.create({
      data: { title, content, rating: Number(rating), phoneId: Number(phoneId), authorId: session.user.id, published: false }
    });
    return res.json(review);
  }
  res.status(405).end();
}

