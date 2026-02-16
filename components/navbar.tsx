import Link from "next/link";
import { Search, User, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="text-2xl font-light tracking-wide">
              Inciardi <span className="font-normal">Prints</span>
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm tracking-wide hover:opacity-60 transition-opacity"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-sm tracking-wide hover:opacity-60 transition-opacity"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm tracking-wide hover:opacity-60 transition-opacity"
            >
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-transparent hover:opacity-60"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-transparent hover:opacity-60"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-transparent hover:opacity-60"
            >
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
