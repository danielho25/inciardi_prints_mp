import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockPrints } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

export default function ListingDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const print = mockPrints.find((p) => p.id === params.id);

  if (!print) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="border-b">
        <div className="container mx-auto px-6 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition-opacity">
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Image */}
          <div className="space-y-6">
            <div className="relative aspect-[3/4] bg-muted">
              <Image
                src={print.imageUrl}
                alt={print.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="space-y-8 lg:pt-8">
            {/* Title & Price */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-light tracking-tight">
                {print.title}
              </h1>
              
              <p className="text-2xl font-light">
                {formatPrice(print.price)}
              </p>

              {print.edition && (
                <p className="text-sm text-muted-foreground">
                  {print.edition}
                </p>
              )}
            </div>

            {/* Description */}
            {print.description && (
              <div className="space-y-2 pb-8 border-b">
                <p className="text-muted-foreground leading-relaxed">
                  {print.description}
                </p>
              </div>
            )}

            {/* Details */}
            <div className="space-y-4 pb-8 border-b">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Category</span>
                <span className="capitalize">{print.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Size</span>
                <span className="capitalize">{print.size}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seller</span>
                <span>{print.sellerName}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full h-12 text-base" size="lg">
                Add to Cart
              </Button>
              {print.isForTrade && (
                <Button variant="outline" className="w-full h-12 text-base" size="lg">
                  Make Trade Offer
                </Button>
              )}
            </div>

            {/* Additional Info */}
            <div className="pt-8 space-y-4 text-xs text-muted-foreground">
              <p>Each print is hand-pulled and may vary slightly from the image shown.</p>
              <p>Ships within 3-5 business days.</p>
            </div>
          </div>
        </div>

        {/* Related Prints */}
        <div className="mt-24 border-t pt-16">
          <h2 className="text-3xl font-light mb-12">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {mockPrints
              .filter((p) => p.id !== print.id && p.category === print.category)
              .slice(0, 4)
              .map((relatedPrint) => (
                <Link
                  key={relatedPrint.id}
                  href={`/listings/${relatedPrint.id}`}
                  className="group block"
                >
                  <div className="relative aspect-[3/4] bg-muted mb-3 editorial-hover">
                    <Image
                      src={relatedPrint.imageUrl}
                      alt={relatedPrint.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <p className="text-sm font-light">{relatedPrint.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(relatedPrint.price)}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
