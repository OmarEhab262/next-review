import React, { Suspense } from "react";
import { IProduct } from "../page";
import Image from "next/image";
import Loading from "./loading";
import { notFound } from "next/navigation";

interface IProducts {
  params: Promise<{
    id: string;
  }>;
}

async function getProduct(id: string): Promise<IProduct> {
  const response = await fetch(`https://dummyjson.com/products/${id}`);

  if (!response.ok) {
    notFound();
  }

  const result = await response.json();

  return result as IProduct;
}

export async function generateStaticParams() {
  const response = await fetch("https://dummyjson.com/products?limit=194");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  if (!Array.isArray(result.products)) {
    throw new Error("Invalid products response");
  }

  return result.products.map((product: IProduct) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({ params }: IProducts) {
  const { id } = await params;
  const product = await getProduct(id);

  const images = Array.isArray(product.images)
    ? product.images.slice(0, 3)
    : [];

  return {
    title: `Product Details - ${product.title || `Product ${id}`}`,
    description: product.description || "Product details",
    openGraph: {
      title: `Product Details - ${product.title || `Product ${id}`}`,
      description: product.description || "Product details",
      url: `https://yourwebsite.com/products/${id}`,
      siteName: "Test Next.js App",
      images: images.map((url) => ({
        url,
        width: 800,
        height: 600,
        alt: product.title || "Product",
      })),
      locale: "en-US",
      type: "website",
    },
  };
}

async function ProductData({ id }: { id: string }) {
  const product = await getProduct(id);

  const productImage =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : null;

  const price = typeof product.price === "number" ? product.price : 0;

  const discount =
    typeof product.discountPercentage === "number"
      ? product.discountPercentage
      : 0;

  return (
    <>
      <div className="h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-xl font-bold">
        {productImage ? (
          <Image
            width={400}
            height={300}
            src={productImage}
            alt={product.title || "Product"}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span>No Image Available</span>
        )}
      </div>

      <div className="p-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          {product.title || "Untitled Product"}
        </h2>

        <p className="text-gray-600 mb-6">
          {product.description || "No description available."}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex gap-3 flex-wrap">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Add to Cart
            </button>

            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Share
            </button>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            {discount > 0 && (
              <span className="text-lg text-gray-400 line-through">
                ${price.toFixed(2)}
              </span>
            )}

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">
                ${price.toFixed(2)}
              </span>

              {discount > 0 && (
                <span className="text-lg font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default async function ProductContent({ params }: IProducts) {
  const { id } = await params;

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Details</h1>

      <Suspense fallback={<Loading />}>
        <ProductData id={id} />
      </Suspense>
    </div>
  );
}
