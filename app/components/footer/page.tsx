import React from 'react';
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-5">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">

          {/* About Section */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-warning">ECW Store</h5>
            <p>
              Your one-stop shop for the latest in electronics, fashion, and more. Quality products with unbeatable prices and fast delivery.
            </p>
          </div>

          {/* Products Section */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-warning">Products</h5>
            <p><Link href="/components/popularproduct" className="text-white" style={{ textDecoration: 'none' }}>Electronics</Link></p>
            <p><Link href="/components/fashionDetails" className="text-white" style={{ textDecoration: 'none' }}>Fashion</Link></p>
            <p><Link href="/components/watchDetails" className="text-white" style={{ textDecoration: 'none' }}>Watches</Link></p>
            <p><Link href="/" className="text-white" style={{ textDecoration: 'none' }}>All Products</Link></p>
          </div>

          {/* Useful Links Section */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-warning">Useful Links</h5>
            <p><Link href="/profile" className="text-white" style={{ textDecoration: 'none' }}>Your Account</Link></p>
            <p><Link href="/orders" className="text-white" style={{ textDecoration: 'none' }}>Track Orders</Link></p>
            <p><Link href="/shipping" className="text-white" style={{ textDecoration: 'none' }}>Shipping</Link></p>
            <p><Link href="/help" className="text-white" style={{ textDecoration: 'none' }}>Help Center</Link></p>
          </div>

          {/* Contact Section */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-warning">Contact</h5>
            <p>aryansrivastav2121@gmail.com</p>
            <p>+ 91 7991915131</p>
          </div>
        </div>

        <hr className="mb-4" />

        {/* Copyright and Social Media Section */}
        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p>
              Copyright ©{new Date().getFullYear()} All rights reserved by:
              <a href="#" style={{ textDecoration: 'none' }}>
                <strong className="text-warning"> Aryan Srivastav</strong>
              </a>
            </p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-end">
              <ul className="list-unstyled list-inline">
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>FB</a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>TW</a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>IG</a>
                </li>
                <li className="list-inline-item">
                  <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>LI</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;