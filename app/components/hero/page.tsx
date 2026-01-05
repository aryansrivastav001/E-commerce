// pages/index.js (Next.js)
"use client"
import { Container, Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <div className="container-fluid p-0">
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100% img-fluid"
            src="/images/slider1.png" // apni image path dalna
            alt="First slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100% img-fluid"
            src="/images/slider2.png" // apni image path dalna
            alt="Second slide"
          />
        </Carousel.Item>
      </Carousel>
    </div>
  );
}
