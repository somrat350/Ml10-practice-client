import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext/AuthContext";

const ProductDetails = () => {
  const params = useParams();
  const id = params.id;
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/products/${id}`, {
          headers: {
            authorization: `Bearer ${user.accessToken}`,
          },
        });
        setProduct(res.data);
      } catch (error) {
        toast.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user]);

  if (loading) return;

  return (
    <div>
      Details here. <br />
      {product.name}
    </div>
  );
};

export default ProductDetails;
