import { getCsrfToken, signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/router'
export default function Login({ csrfToken }){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const router = useRouter();
  async function onSubmit(e){
    e.preventDefault();
    const res = await signIn('credentials',{ redirect: false, email, password });
    if(res.ok) router.push('/');
    else alert('Login failed');
  }
  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full border p-2" />
        <button className="bg-slate-800 text-white px-4 py-2">Login</button>
      </form>
    </div>
  )
}

export async function getServerSideProps(context){
  return { props: { csrfToken: await getCsrfToken(context) } }
}

