import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const products = [
  { id: 1, name: "Pizza", price: 30, image: "https://via.placeholder.com/100" },
  { id: 2, name: "Hamburger", price: 15, image: "https://via.placeholder.com/100" },
  { id: 3, name: "Bread", price: 20, image: "https://via.placeholder.com/100" },
  { id: 4, name: "Cake", price: 10, image: "https://via.placeholder.com/100" },
];

const ProductList: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <div className="p-4 border w-1/2">
      <h2 className="font-bold text-xl mb-2">List Products</h2>
      {products.map((p) => (
        <div key={p.id} className="flex justify-between items-center border-b py-2">
          <div className="flex gap-2">
            <img src={p.image} alt={p.name} className="w-16 h-16" />
            <div>
              <h3>{p.name}</h3>
              <p>{p.price} USD</p>
            </div>
          </div>
          <button
            onClick={() => dispatch(addToCart(p))}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
