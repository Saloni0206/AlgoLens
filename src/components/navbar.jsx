import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Github, Home, Info } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-background shadow-sm py-1 px-6 flex justify-between items-center">
      
      <Link href="/" className="text-xl font-bold">
        AlgoLens
      </Link>

      <div className="flex items-center space-x-4">
        
        <Button variant="ghost" size="lg" asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Home
          </Link>
        </Button>

        <Button variant="ghost" size="lg" asChild>
          <Link href="/about">
            <Info className="h-4 w-4" />
            About
          </Link>
        </Button>

        <Button size="icon" variant="ghost" asChild>
          <Link
            href="https://github.com/Saloni0206/AlgoLens"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-5 w-5" />
          </Link>
        </Button>

      </div>
    </nav>
  )
}