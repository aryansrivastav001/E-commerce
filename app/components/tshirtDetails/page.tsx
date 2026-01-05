"use client"
import React, { useState } from 'react'

const ProductSection = ({ title, price, description, images, reverse = false }: any) => {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="row align-items-center mb-5 border-bottom pb-5">
      <div className={`col-md-6 mb-4 mb-md-0 ${reverse ? 'order-md-2' : ''}`}>
        <img src={mainImage} alt={title} className="img-fluid rounded shadow-sm w-100" style={{ height: '400px', objectFit: 'cover' }} />
        <div className="d-flex mt-3 gap-2">
          {images.map((img: string, index: number) => (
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
      <div className={`col-md-6 ${reverse ? 'order-md-1' : ''}`}>
        <h2 className="fw-bold mb-2">{title}</h2>
        <h4 className="text-primary mb-3">{price}</h4>
        <p className="text-muted mb-4">{description}</p>
        <button className="btn btn-dark px-4">Add to Cart</button>
      </div>
    </div>
  )
}

const TshirtDetails = () => {
  return (
    <div className="container py-5">
      {/* Section 1: T-Shirt */}
      <ProductSection
        title="Classic Cotton T-Shirt"
        price="$25.00"
        description="A comfortable, breathable cotton t-shirt perfect for everyday wear. Available in multiple colors."
        images={[
          "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/2294342/pexels-photo-2294342.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/4066296/pexels-photo-4066296.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
      />

      {/* Section 2: Jacket */}
      <ProductSection
        title="Stylish Denim Jacket"
        price="$85.00"
        description="Upgrade your layers with this classic denim jacket. Durable, stylish, and goes with everything."
        images={[
          "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/16170/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
        reverse={true}
      />

      {/* Section 3: Shirt */}
      <ProductSection
        title="Formal White Shirt"
        price="$45.00"
        description="Look sharp in this crisp white formal shirt. Ideal for office wear or special occasions."
        images={[
          "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/1304647/pexels-photo-1304647.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
      />
    </div>
  )
}

export default TshirtDetails