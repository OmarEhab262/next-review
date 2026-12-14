import Image from "next/image";
import Link from "next/link";

export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  images?: string[];
  discountPercentage?: number;
}

async function getProducts(): Promise<IProduct[]> {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  if (!Array.isArray(result.products)) {
    throw new Error("Invalid products response");
  }

  return result.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
          <p className="text-gray-600 mt-1">
            Browse our collection of premium items.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const productImage =
            Array.isArray(product.images) && product.images.length > 0
              ? product.images[0]
              : null;

          const price = typeof product.price === "number" ? product.price : 0;

          return (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6">
                <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-medium">
                  {productImage ? (
                    <Image
                      src={productImage}
                      alt={product.title || "Product"}
                      width={400}
                      height={300}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <span>No Image Available</span>
                  )}
                </div>

                <div className="flex justify-between items-baseline mb-2 gap-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    {product.title || "Untitled Product"}
                  </h2>

                  <span className="text-blue-600 font-semibold">
                    ${price.toFixed(2)}
                  </span>
                </div>

                <p className="text-gray-600 text-sm">
                  {product.description || "No description available."}
                </p>
              </div>

              <div className="px-6 pb-6 pt-0">
                <Link
                  className="block text-center cursor-pointer w-full bg-gray-50 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg border border-gray-200 transition-colors"
                  href={`/products/${product.id}`}
                >
                  View Details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
