import { PrintItem } from '@/components/print-item';
import { Filters } from '@/components/filters';
import { mockPrints } from '@/lib/mock-data';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="border-b">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-center mb-6">
            All Prints
          </h1>
          <p className="text-center text-muted-foreground max-w-xl mx-auto">
            Hand-printed art celebrating everyday objects. Each piece is unique.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-32">
              <Filters />
            </div>
          </aside>

          {/* Prints Grid */}
          <div className="lg:col-span-4">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b">
              <p className="text-sm text-muted-foreground">
                {mockPrints.length} prints
              </p>
              <select className="text-sm border-none bg-transparent focus:outline-none cursor-pointer">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            {/* Prints Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
              {mockPrints.map((print) => (
                <PrintItem key={print.id} print={print} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
