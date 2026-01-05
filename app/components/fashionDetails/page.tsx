"use client"
import React, { useState } from 'react'

const ProductSection = ({ title, price, description, images, optionTitle, options, reverse = false }: any) => {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="row align-items-center mb-5 border-bottom pb-5">
      <div className={`col-md-6 mb-4 mb-md-0 ${reverse ? 'order-md-2' : ''}`}>
         <img src={mainImage} alt={title} className="img-fluid rounded shadow-sm w-100" style={{ height: '500px', objectFit: 'cover' }} />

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
        <h2 className="fw-bold mb-3">{title}</h2>
        <h4 className="text-warning mb-3">{price}</h4>
        <p className="text-muted mb-4">{description}</p>

        <div className="mb-4">
          <h6 className="fw-bold mb-2">{optionTitle}</h6>
          <div className="btn-group" role="group">
            {options.map((opt: string, idx: number) => (
               <button key={idx} type="button" className="btn btn-outline-dark">{opt}</button>
            ))}
          </div>
        </div>

        <button className="btn btn-dark btn-lg px-4">Add to Cart</button>
      </div>
    </div>
  )
}

const FashionDetails = () => {
  return (
    <div className="container py-5">
      {/* Section 1: Makeup */}
      <ProductSection
        title="Premium Makeup Kit"
        price="$45.00"
        description="Enhance your beauty with this premium makeup kit. Includes high-quality brushes, palettes, and essentials for a flawless look. Perfect for professional or daily use."
        images={[
          "https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/2688991/pexels-photo-2688991.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
        optionTitle="Select Shade"
        options={["Fair", "Medium", "Tan", "Deep"]}
      />

      {/* Section 2: Handbag */}
      <ProductSection
        title="Luxury Leather Handbag"
        price="$120.00"
        description="A statement piece for your wardrobe. This genuine leather handbag combines elegance with practicality, featuring spacious compartments and gold-tone hardware."
        images={[
          "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
        optionTitle="Select Color"
        options={["Black", "Brown", "Red", "Beige"]}
        reverse={true}
      />

      {/* Section 3: Heels */}
      <ProductSection
        title="Elegant High Heels"
        price="$65.00"
        description="Step out in style with these elegant high heels. Designed for comfort and sophistication, perfect for parties, weddings, or formal events."
        images={[
          "https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/137603/pexels-photo-137603.jpeg?auto=compress&cs=tinysrgb&w=600",
          "https://images.pexels.com/photos/1446524/pexels-photo-1446524.jpeg?auto=compress&cs=tinysrgb&w=600"
        ]}
        optionTitle="Select Size"
        options={["36", "37", "38", "39", "40"]}
      />
    </div>
  )
}

export default FashionDetails