'use client'
import Link from 'next/link'
import React from 'react'
import { useCart } from '../cardopage/CartContext'

function FeaturedProductPage() {
  const { addToCart } = useCart();
  return (
    <>
    <div className="container-fluid mt-2 shadow-lg p-3">
     <h2>Featured Product</h2>
    </div>
    <div className="featureditems shadow-lg p-3">
     <div className="row">
        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/tshirtDetails" className="text-decoration-none text-dark">
              <img src="/images/topwear.jpg" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Top Wear</h6>
                <div className="text-warning mb-1"><small>★★★★☆</small></div>
                <h6 className="fw-bold mb-0">₹ 499</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 1, name: "Top Wear", price: 499, image: "/images/topwear.jpg" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/tshirtDetails" className="text-decoration-none text-dark">
              <img src="/images/redjacket.jpg" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Red Jacket</h6>
                <div className="text-warning mb-1"><small>★★★★☆</small></div>
                <h6 className="fw-bold mb-0">₹ 999</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 2, name: "Red Jacket", price: 999, image: "/images/redjacket.jpg" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/tshirtDetails" className="text-decoration-none text-dark">
              <img src="/images/professional.png" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Professional Suit</h6>
                <div className="text-warning mb-1"><small>★★★★★</small></div>
                <h6 className="fw-bold mb-0">₹ 1999</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 3, name: "Professional Suit", price: 1999, image: "/images/professional.png" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/fashionDetails" className="text-decoration-none text-dark">
              <img src="/images/fashion3.jpg" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Fashion Dress</h6>
                <div className="text-warning mb-1"><small>★★★★☆</small></div>
                <h6 className="fw-bold mb-0">₹ 799</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 4, name: "Fashion Dress", price: 799, image: "/images/fashion3.jpg" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/tshirtDetails" className="text-decoration-none text-dark">
              <img src="/images/fullsleeve.png" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Full Sleeve</h6>
                <div className="text-warning mb-1"><small>★★★★☆</small></div>
                <h6 className="fw-bold mb-0">₹ 599</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 5, name: "Full Sleeve", price: 599, image: "/images/fullsleeve.png" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <Link href="/components/watchDetails" className="text-decoration-none text-dark">
              <img src="/images/watch5.jpg" className='card-img-top img-fluid' style={{ height: '250px', objectFit: 'cover' }} alt="Featured Product"/>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold mb-1">Smart Watch</h6>
                <div className="text-warning mb-1"><small>★★★★★</small></div>
                <h6 className="fw-bold mb-0">₹ 2499</h6>
              </div>
            </Link>
            <div className="card-footer bg-transparent border-0 p-2">
              <Link
                href="/components/cardopage"
                className="btn btn-primary btn-sm w-100"
                onClick={() => addToCart({ id: 6, name: "Smart Watch", price: 2499, image: "/images/watch5.jpg" })}
              >
                Add to Cart
              </Link>
            </div>
          </div>
        </div>
     </div>
    </div>
    </>
  )
}

export default FeaturedProductPage