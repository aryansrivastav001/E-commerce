"use client"
import React, { useState } from 'react'
import Link from 'next/link'

type ProductType = {
  id: number;
  title: string;
  price: string;
  description: string;
  image: string;
  thumbnails: string[];
}

const ProductItem = ({ product }: { product: ProductType }) => {
  const [mainImage, setMainImage] = useState(product.image);

  return (
    <div className="row mb-5 align-items-center border-bottom pb-5">
      <div className="col-md-6 mb-4 mb-md-0">
        <img src={mainImage} alt={product.title} className="img-fluid rounded shadow-sm" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
        <div className="d-flex mt-3 gap-3">
          {product.thumbnails.map((thumb: string, index: number) => (
            <img
              key={index}
              src={thumb}
              alt={`Thumbnail ${index + 1}`}
              className={`img-thumbnail ${mainImage === thumb ? 'border-warning border-2' : ''}`}
              style={{ width: '100px', height: '80px', objectFit: 'cover', cursor: 'pointer' }}
              onClick={() => setMainImage(thumb)}
            />
          ))}
        </div>
      </div>
      <div className="col-md-6">
        <h2 className="fw-bold">{product.title}</h2>
        <h4 className="text-warning fw-bold my-3">{product.price}</h4>
        <p className="text-secondary mb-4">{product.description}</p>
        <Link href="/cart" className="btn btn-dark px-4 py-2">Add to Cart</Link>
      </div>
    </div>
  );
};

const PopularDetails = () => {
  const products = [
    {
      id: 1,
      title: "Smart Watch Series 7",
      price: "$150.00",
      description: "Experience the future on your wrist with the Smart Watch Series 7. Featuring a larger display, faster charging, and advanced health monitoring capabilities.",
      image: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=600",
      thumbnails: [
        "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/110471/pexels-photo-110471.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600"
      ]
    },
    {
      id: 2,
      title: "Smartphone Pro Max",
      price: "$999.00",
      description: "The ultimate smartphone experience with a pro-grade camera, all-day battery life, and the fastest chip ever in a smartphone.",
      image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600",
      thumbnails: [
        "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600"
      ]
    },
    {
      id: 3,
      title: "Professional DSLR Camera",
      price: "$1200.00",
      description: "Capture the world in stunning detail with this professional DSLR camera. Features high-resolution sensor, 4K video recording, and interchangeable lenses.",
      image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=600",
      thumbnails: [
        "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1203803/pexels-photo-1203803.jpeg?auto=compress&cs=tinysrgb&w=600"
      ]
    }
  ];

  return <div className="container py-5">{products.map(p => <ProductItem key={p.id} product={p} />)}</div>
}
export default PopularDetails