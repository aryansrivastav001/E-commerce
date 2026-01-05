import Image from "next/image";
import Slider from "./components/hero/page";
import Popular from "./components/popularproduct/page";
import FeaturedProduct from "./components/featuredproduct/page";



export default function Home() {
  return (
   <>
   <div><Slider/></div>
   <div><Popular/></div>
   <div><FeaturedProduct/></div>
   </>
  );
}
