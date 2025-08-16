import {PrismaClient} from '@prisma/client'
import Layout from '../../components/Layout'
import SpecsTable from '../../components/SpecsTable'
import Link from 'next/link'

export async function getServerSideProps(ctx){
  const {slug} = ctx.params;
  const prisma = new PrismaClient();
  const phone = await prisma.phone.findUnique({where:{slug}});
  if(!phone) return {notFound:true};
  const reviews = await prisma.review.findMany({where:{phoneId: phone.id, published:true}, include:{author:true}});
  return {props:{phone: JSON.parse(JSON.stringify(phone)), reviews: JSON.parse(JSON.stringify(reviews))}};
}

export default function PhonePage({phone, reviews}){
  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold">{phone.brand} {phone.model}</h1>
        <p className="text-sm text-slate-500">Released: {phone.releaseDate ? new Date(phone.releaseDate).toDateString() : '—'}</p>
        <div className="mt-4">
          <SpecsTable phone={phone} />
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-semibold">Reviews</h2>
          {reviews.length===0 ? <p>No reviews yet.</p> : reviews.map(r=> (
            <div key={r.id} className="border p-3 rounded mt-2">
              <div className="font-medium">{r.title} — {r.rating}/10</div>
              <div className="text-sm text-slate-600">By {r.author.name}</div>
              <div className="mt-2" dangerouslySetInnerHTML={{__html: r.content}} />
            </div>
          ))}
          <Link href="/account/login"><a className="text-blue-600">Log in to write a review</a></Link>
        </div>
      </div>
    </Layout>
  )
}

