import Image from "next/image";
import Link from "next/link";

export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  discountPercentage?: number;
}

async function getProducts() {
  "use cache";
  const data = await fetch("https://dummyjson.com/products");
  const result = await data.json();
  console.log("result", result);
  return result.products as IProduct[];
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
        {products?.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
          >
            <div className="p-6">
              <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-medium">
                <Image
                  src={product.images[0]}
                  alt={product.title}
                  width={400}
                  height={300}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h2 className="text-xl font-bold text-gray-900">
                  {product.title}
                </h2>
                <span className="text-blue-600 font-semibold">
                  ${product.price.toFixed(2)}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{product.description}</p>
            </div>
            <div className=" px-6 pb-6 pt-0">
              <Link className="" href={`/products/${product.id}`}>
                <button className="cursor-pointer w-full bg-gray-50 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg border border-gray-200 transition-colors">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
