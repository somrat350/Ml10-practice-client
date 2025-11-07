import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import { toast } from "react-toastify";

const AllProducts = () => {
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState([])

  useEffect(()=>{
    const fetchData = async ()=>{
      try {
        const res = await axios.get("http://localhost:3000/products");
        setProducts(res.data);
      } catch (error) {
        toast.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData()
  },[])

  if(loading)return
  return (
    <div className='mt-10'>
      <h2 className='text-center text-4xl font-bold'>All Products</h2>
      <div className="mt-10 grid grid-cols-3 gap-5">
        {
          products.map(product=><ProductCard key={product._id} product={product}/>)
        }
      </div>
    </div>
  );
};

export default AllProducts;