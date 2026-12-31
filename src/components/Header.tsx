
export default function Header() {
  return (
      <header className="w-full bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="text-xl font-bold">
              Fun with horses
            </div>

            <nav className="hidden md:flex gap-6">
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </nav>

            <button className="md:hidden">
              Menu
            </button>
          </div>
        </div>
      </header>
  )
}
