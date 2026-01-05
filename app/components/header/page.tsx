"use client"
import Search from '../search/page'
import Link from 'next/link'
import Nav from "./../nav/page"

function Header() {
  return (
    <>
    <div className="container-fluid" style={{backgroundColor:"darkblue"}}>
      <div className="container-fluid   d-flex flex-column flex-md-row justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-4">
        <img src="/images/shopify.png" alt="Logo"className='mt-4' style={{width:"130px",marginLeft:"20px"}}/>
        <div className="text-white">
          <p className="m-0" style={{fontSize:"12px"}}>Welcome</p>
          <p className="m-0 fw-bold" style={{fontSize:"14px"}}>To Store</p>
        </div>
      </div>
      <Search/>
      <div className="d-flex align-items-center gap-5 mt-3 mt-md-0">
      <div className="d-flex justify-content-between gap-3">
        <Link  style={{color:"white",textDecoration:"none"}} href={"/login"}>Login</Link>
        <span style={{color:"white"}}>|</span>
        <Link style={{color:"white",textDecoration:"none"}} href={"/register"}>Register</Link>
      </div>
      <div className="icon d-flex justify-content-between gap-3 me-5">
        <div className="bagicon">
        <Link style={{color:"white",fontSize:"20px"}} href={"/"}>
        <i className="bi bi-bag-dash"></i>
        </Link>
        </div>
      <div className="hearticon">
        <Link style={{color:"white",fontSize:"20px"}} href={"/"}>
        <i className="bi bi-cart-dash"></i>
        </Link>
        </div>
      </div>
      </div>
      </div>
       <Nav/>
    </div>
    </>
  )
}

export default Header