import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ProductCard from "../Components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/latestProducts");
        setProducts(res.data);
      } catch (error) {
        toast.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }),
    [];

  if (loading) return;
  return (
    <div>
      <h2 className="text-4xl text-center">Latest Products</h2>
      <div className="grid grid-cols-3 gap-5 mt-10">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
