import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { addToCart } from "../reducers/cartReducer";

const ProductList: React.FC = () => {
  const products = useSelector((state: RootState) => state.products); // lấy dữ liệu từ store
  const dispatch = useDispatch();

  return (
    <div className="w-1/2 border rounded shadow-md">
      <div className="bg-blue-600 text-white font-bold p-2">List Products</div>
      <div className="p-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex justify-between items-center border-b py-3"
          >
            {/* Hình + mô tả */}
            <div className="flex gap-3 items-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-gray-600 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  At dicta asperiores veniam repellat unde debitis quisquam magni magnam ut deleniti!
                </p>
              </div>
            </div>

            {/* Giá + nút Add */}
            <div className="flex flex-col items-center">
              <span className="bg-red-500 text-white px-3 py-1 rounded mb-2">
                {product.price} USD
              </span>
              <button
                onClick={() => dispatch(addToCart(product))}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
