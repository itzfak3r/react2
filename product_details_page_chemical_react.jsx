import React, { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

// Product Details Page (single-file React component)
// TailwindCSS required. This component uses shadcn/ui + lucide-react icons per project conventions.
// Paste this file into a Next.js / Vite React app set up with Tailwind and shadcn components.

type Product = {
  id: string;
  name: string;
  shortDesc: string;
  cas: string;
  formula?: string;
  molecularWeight?: string;
  purity?: string;
  packaging?: string;
  storage?: string;
  hazardStatements: string[];
  pictograms: string[]; // small icon names / semantic
  pricePerKg?: string;
  imageGallery: string[];
  sdsUrl?: string;
  specifications: Record<string, string>;
};

const sampleProduct: Product = {
  id: "P-CH-001",
  name: "Sodium Lauryl Sulfate (SLS) — Industrial Grade",
  shortDesc:
    "High-purity anionic surfactant used in detergents, emulsifiers, and laboratory formulations.",
  cas: "151-21-3",
  formula: "C12H25NaO4S",
  molecularWeight: "288.38 g/mol",
  purity: "> 99%",
  packaging: "25 kg bag / 200 kg drum",
  storage: "Keep in a cool, dry place; avoid moisture and heat",
  hazardStatements: [
    "H315: Causes skin irritation.",
    "H319: Causes serious eye irritation.",
  ],
  pictograms: ["corrosion", "exclamation"],
  pricePerKg: "$2.50",
  imageGallery: [
    "https://images.unsplash.com/photo-1582719478176-8b2a3e6f6b9e?auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1582719478116-7b2a3d6f6b4a?auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1582719478199-6b1b3e6f6c2b?auto=format&fit=crop&w=800&q=60",
  ],
  sdsUrl: "#",
  specifications: {
    "Appearance": "White crystalline powder",
    "Solubility": "Soluble in water",
    "pH (1% solution)": "6.5 - 8.5",
    "Free Alkali": "< 0.5%",
  },
};

export default function ProductDetailsPage({ product = sampleProduct }: { product?: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.imageGallery[0]);
  const [qty, setQty] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-start justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{product.name}</h1>
            <p className="mt-2 text-slate-600">{product.shortDesc}</p>
            <div className="mt-3 flex items-center gap-2">
              <Badge>CAS: {product.cas}</Badge>
              <Badge>{product.purity}</Badge>
              <Badge>{product.packaging}</Badge>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" className="inline-flex items-center gap-2">
              <Download size={16} /> SDS
            </Button>
            <Button className="inline-flex items-center gap-2">Request Quote</Button>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Gallery */}
          <section className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <div className="w-full rounded-md overflow-hidden shadow-sm">
                  <img
                    src={selectedImage}
                    alt={`${product.name} — image`}
                    className="w-full h-64 object-cover"
                  />
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3">
                  {product.imageGallery.map((img) => (
                    <button
                      key={img}
                      onClick={() => setSelectedImage(img)}
                      className={`ring-2 ring-offset-2 rounded-md overflow-hidden ${
                        selectedImage === img ? "ring-indigo-500" : "ring-transparent"
                      }`}
                    >
                      <img src={img} className="h-20 w-full object-cover" alt="thumb" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Key Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-700">
                  {Object.entries(product.specifications).map(([k, v]) => (
                    <li key={k} className="flex justify-between">
                      <span className="font-medium">{k}</span>
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Safety</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <Flame />
                  <span className="font-medium">Hazard Statements</span>
                </div>
                <ul className="list-disc pl-5 text-sm text-slate-700">
                  {product.hazardStatements.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2">
                  <a href={product.sdsUrl} className="inline-flex items-center gap-2 underline">
                    <Download size={14} /> Download SDS
                  </a>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Details + Purchase */}
          <section className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div>
                    <p className="text-2xl font-semibold text-slate-900">{product.pricePerKg} / kg</p>
                    <p className="mt-1 text-sm text-slate-600">Bulk pricing available — contact us for discounts</p>

                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <div className="text-xs text-slate-500">Molecular Formula</div>
                        <div className="font-medium">{product.formula}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Molecular Weight</div>
                        <div className="font-medium">{product.molecularWeight}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Storage</div>
                        <div className="font-medium">{product.storage}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded-md overflow-hidden">
                      <button
                        className="px-3 py-2 text-sm"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                      >
                        -
                      </button>
                      <div className="px-4 py-2 bg-slate-50 text-sm">{qty}</div>
                      <button className="px-3 py-2 text-sm" onClick={() => setQty((q) => q + 1)}>
                        +
                      </button>
                    </div>

                    <Button className="inline-flex items-center gap-2">Add to Cart</Button>
                    <Button variant="ghost" className="inline-flex items-center gap-2">
                      Request Quote
                    </Button>
                  </div>
                </div>

                <div className="mt-6">
                  <Tabs defaultValue="description">
                    <TabsList>
                      <TabsTrigger value="description">Description</TabsTrigger>
                      <TabsTrigger value="specs">Specifications</TabsTrigger>
                      <TabsTrigger value="safety">Safety & SDS</TabsTrigger>
                      <TabsTrigger value="reviews">Reviews</TabsTrigger>
                    </TabsList>

                    <TabsContent value="description">
                      <div className="prose max-w-none mt-4 text-slate-700">
                        <p>
                          {product.name} is a high-quality industrial surfactant widely used in detergent
                          formulations, emulsions, and as a wetting agent in various processing steps.
                        </p>
                        <p>
                          Typical applications include household cleaning products, textile processing, and
                          laboratory research. Always consult the SDS before handling and use proper personal
                          protective equipment.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="specs">
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(product.specifications).map(([k, v]) => (
                          <div key={k} className="p-4 border rounded-md bg-white">
                            <div className="text-xs text-slate-500">{k}</div>
                            <div className="font-medium mt-1">{v}</div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="safety">
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border rounded-md bg-white">
                          <div className="flex items-center gap-2">
                            <AlertTriangle />
                            <div className="font-medium">Hazard Warnings</div>
                          </div>
                          <ul className="list-disc pl-5 mt-2 text-sm text-slate-700">
                            {product.hazardStatements.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 border rounded-md bg-white">
                          <div className="flex items-center gap-2">
                            <Box />
                            <div className="font-medium">Handling & Storage</div>
                          </div>
                          <p className="mt-2 text-sm text-slate-700">{product.storage}</p>
                          <a href={product.sdsUrl} className="mt-3 inline-flex items-center gap-2 underline">
                            <Download size={14} /> Download full SDS
                          </a>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="reviews">
                      <div className="mt-4 space-y-4">
                        <div className="p-4 border rounded-md bg-white">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">Great for formulation</div>
                              <div className="text-xs text-slate-500">— Lab Manager, 2024</div>
                            </div>
                            <div className="text-sm text-slate-500">★★★★★</div>
                          </div>
                          <p className="mt-2 text-sm text-slate-700">Consistent purity and easy to dissolve — excellent.</p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Flame />
                    <div>
                      <div className="text-xs text-slate-500">Hazard</div>
                      <div className="font-medium">Irritant</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Download />
                    <div>
                      <div className="text-xs text-slate-500">Documentation</div>
                      <a href={product.sdsUrl} className="block font-medium underline">SDS / Certificate</a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Box />
                    <div>
                      <div className="text-xs text-slate-500">Lead Time</div>
                      <div className="font-medium">1-2 weeks</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>

        <footer className="mt-12 text-center text-sm text-slate-500">© {new Date().getFullYear()} ChemicalSupply Inc. — All rights reserved.</footer>
      </div>
    </div>
  );
}
