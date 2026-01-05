"use client"
import React, { useState } from 'react'

const WatchDetails = () => {
  const [mainImage, setMainImage] = useState("/images/watch.png");

  const thumbnails = [
    "/images/watch.png",
    "/images/watch3.jpg",
    "/images/watch8.jpg"
  ];

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
           <img src={mainImage} alt="Watch Details" className="img-fluid rounded shadow-sm w-100" style={{ height: '500px', objectFit: 'cover' }} />
           <div className="d-flex mt-3 gap-2">
             {thumbnails.map((img, index) => (
               <img
                 key={index}
                 src={img}
                 alt={`Thumbnail ${index}`}
                 className={`img-thumbnail ${mainImage === img ? 'border-dark border-2' : ''}`}
                 style={{ width: '100px', height: '100px', objectFit: 'cover', cursor: 'pointer' }}
                 onClick={() => setMainImage(img)}
               />
             ))}
           </div>
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Smart Watch Series 7</h2>
          <h4 className="text-primary mb-3">$150.00</h4>
          <p className="text-muted mb-4">
            Experience the future on your wrist with the Smart Watch Series 7. Featuring a larger display, faster charging, and advanced health monitoring capabilities.
          </p>
          <button className="btn btn-dark btn-lg px-4">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default WatchDetails