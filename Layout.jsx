import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Layout({children}){
  const { data: session } = useSession();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/"><a className="font-bold text-lg">SmartSpec</a></Link>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/compare">Compare</Link>
            { session ? (
              <>
                <Link href="/account/profile">Profile</Link>
                { session.user.isAdmin && <Link href="/admin">Admin</Link> }
                <button onClick={()=> signOut()} className="ml-2">Sign out</button>
              </>
            ) : (
              <Link href="/account/login">Login</Link>
            )}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="text-center text-sm p-4 text-slate-500">© SmartSpec</footer>
    </div>
  )
}

