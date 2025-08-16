import Link from 'next/link'
export default function PhoneCard({phone}){
  return (
    <Link href={`/phones/${phone.slug}`} className="block border rounded-lg p-4 hover:shadow">
      <div className="font-semibold">{phone.brand} {phone.model}</div>
      <div className="text-sm text-slate-500">{phone.displaySize || '-'} • {phone.ram ? phone.ram + 'GB' : '-'}</div>
      <div className="mt-2">Score: {phone.score ?? 'N/A'}</div>
    </Link>
  )
}

