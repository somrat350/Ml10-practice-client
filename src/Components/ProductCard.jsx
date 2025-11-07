import { Link } from "react-router";

const ProductCard = ({product}) => {
  return (
    <div className='flex flex-col gap-5 p-5 border border-gray-500 rounded-xl'>
      <h2 className='text-2xl line-clamp-2'>{product.name}</h2>
      <Link to={`/allProducts/${product._id}`} className="btn btn-primary w-full">Details</Link>
    </div>
  );
};

export default ProductCard;