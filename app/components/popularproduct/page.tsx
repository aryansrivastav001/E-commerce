"use client"
import React from 'react'
import Link from 'next/link'

const PopularProducts = () => {
  const tabNames = [
    "All Products",
    "Electronics",
    "Jewelry",
    "Women's Fashion",
    "Men's Fashion",
    "Watches",
    "Aryan",
    "Srivastav",
    "Watch",
    "Smart Watch"
  ];

  const products = [
    { id: 1, img: "images/watch.png", name: "Smart Watch Series 7", price: 150.00, rating: 5, link: "/components/watchDetails" },
    { id: 2, img: "images/fashion1.png", name: "Trendy Fashion Jacket", price: 80.00, rating: 4, link: "/components/fashionDetails" },
    { id: 3, img: "images/phone.png", name: "Smartphone Pro Max", price: 999.00, rating: 5, link: "/components/popularDetails" },
    { id: 4, img: "images/watch3.jpg", name: "Classic Leather Watch", price: 120.00, rating: 4, link: "/components/watchDetails" },
    { id: 5, img: "images/watch8.jpg", name: "Digital Sport Watch", price: 45.00, rating: 3, link: "/components/watchDetails" },
    { id: 6, img: "images/phone.png", name: "Smartphone Lite", price: 399.00, rating: 4, link: "/components/popularDetails" },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Popular Products</h2>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-container {
          overflow: hidden;
          white-space: nowrap;
        }
        .marquee-content {
          display: inline-block;
          animation: scroll 20s linear infinite;
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-container mb-4">
        <div className="marquee-content">
          {[...tabNames, ...tabNames].map((name, index) => (
             <button key={index} className="btn btn-outline-dark rounded-pill px-4 mx-2">{name}</button>
          ))}
        </div>
      </div>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-6 col-md-4 col-lg-2 productitems shadow-lg p-2 mb-3 d-flex flex-column">
            <Link href={product.link} style={{ textDecoration: 'none' }}>
              <img src={product.img} className='img-fluid w-100' alt={product.name} style={{cursor: 'pointer'}} />
            </Link>
            <div className="mt-2 d-flex flex-column flex-grow-1">
               <h6 className="mb-1">{product.name}</h6>
               <div className="text-warning mb-1">
                 {'★'.repeat(product.rating)}{'☆'.repeat(5-product.rating)}
               </div>
               <h5 className="fw-bold">${product.price.toFixed(2)}</h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PopularProducts