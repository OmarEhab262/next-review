import React, { Suspense } from "react";
import { IProduct } from "../page";
import Image from "next/image";
import Loading from "./loading";

interface IProducts {
  params: Promise<{
    id: string;
  }>;
}

async function getProduct(id: string) {
  const data = await fetch(`https://dummyjson.com/products/${id}`);
  const result = await data.json();
  return result as IProduct;
}

export async function generateMetadata({ params }: IProducts) {
  const { id } = await params;

  const product = await getProduct(id);
  const previousImages = product.images.slice(0, 3); // Get the first 3 images for previousImages
  return {
    title: `Product Details - ${product.title} `,
    description: product.description,
    openGraph: {
      title: `Product Details - ${product.title}`,
      description: product.description,
      url: `https://yourwebsite.com/products/${id}`,
      siteName: "Test Next.js App",
      images: [
        { url: previousImages[0], width: 800, height: 600, alt: product.title },
        {
          url: previousImages[1],
          width: 1800,
          height: 160,
          alt: product.title,
        },
      ],
      locale: "en-US",
      type: "website",
    },
  };
}
async function ProductData({ id }: { id: string }) {
  const product = await getProduct(id);

  return (
    <>
      <div className="h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-xl font-bold">
        <Image
          width={400}
          height={300}
          src={product.images[0]}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          {product.title}
        </h2>

        <p className="text-gray-600 mb-6">{product.description}</p>

        <div className="flex justify-between items-baseline mb-4">
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold">
              Add to Cart
            </button>

            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold">
              Share
            </button>
          </div>

          <span className="text-2xl font-bold text-blue-600">
            <span className="font-normal text-green-500">$</span>
            {product.price.toFixed(2)}
          </span>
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
