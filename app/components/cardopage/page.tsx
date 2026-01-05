'use client'
import React from 'react'
import Link from 'next/link'
import { useCart } from './CartContext'

function CartPage() {
  const { cart, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="d-flex vh-100 align-items-center justify-content-center bg-light">
        <h2 className="fw-bold text-secondary">Your Cart is Empty</h2>
      </div>
    )
  }

  return (
    <div className="container py-5" style={{ minHeight: '100vh' }}>
      <h1 className="fw-bold mb-5 text-center">Shopping Cart</h1>

      <div className="row g-3">
        {cart.map((item) => (
          <div key={item.id} className="col-12">
            <div className="card shadow-sm">
              <div className="card-body d-flex flex-column flex-md-row align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3 w-100">
                  {/* Ensure your product object has an image URL */}
                  <img src={item.image} alt={item.name} className="rounded" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                  <div>
                    <h5 className="card-title mb-1">{item.name}</h5>
                    <p className="text-muted mb-0">Price: ₹{item.price}</p>
                    <p className="text-muted mb-0">Qty: {item.quantity}</p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="btn btn-danger mt-3 mt-md-0"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-top pt-4 d-flex flex-column align-items-end">
        <h2 className="fw-bold mb-3">Total: ₹{cartTotal}</h2>
        <Link href="/components/checkout">
          <button className="btn btn-primary btn-lg px-5">
            Checkout
          </button>
        </Link>
      </div>
    </div>
  )
}

export default CartPage