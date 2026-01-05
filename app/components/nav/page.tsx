"use client"
import React, { useEffect } from 'react'
import Link from 'next/link'
function Nav() {
  useEffect(() => {
    // @ts-ignore
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <div className='container  d-flex justify-content-between p-2 gap-3 align-items-center'>
     <Link style={{color:"white",textDecoration:"none"}}  href={"/"}>Home</Link>
      <Link style={{color:"white",textDecoration:"none"}}  href={"/"}>Frouits</Link>
      <Link style={{color:"white",textDecoration:"none"}}  href={"/"}>Meats</Link>

      <Link className="d-none d-lg-block" style={{color:"white",textDecoration:"none"}}  href={"/"}>Breakfast</Link>
      <Link className="d-none d-lg-block" style={{color:"white",textDecoration:"none"}}  href={"/"}>Breads</Link>
      <Link className="d-none d-lg-block" style={{color:"white",textDecoration:"none"}}  href={"/"}>Backery</Link>
      <Link className="d-none d-lg-block" style={{color:"white",textDecoration:"none"}}  href={"/"}>Frozen Food</Link>
      <div className="dropdown">
        <button className="btn dropdown-toggle text-white p-0 border-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          more
        </button>
        <ul className="dropdown-menu" style={{backgroundColor:"darkblue"}}>
          <li><Link className="dropdown-item" style={{color:"white"}} href={"/"}>Biscutits & Snacks</Link></li>
          <li><Link className="dropdown-item" style={{color:"white"}} href={"/"}>Geocery & Snacks</Link></li>
          <li><Link className="dropdown-item" style={{color:"white"}} href={"/"}>Laptop</Link></li>
          <li><Link className="dropdown-item" style={{color:"white"}} href={"/"}>Mobile</Link></li>
        </ul>
      </div>
    </div>
  )
}

export default Nav