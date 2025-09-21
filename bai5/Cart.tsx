import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

const Cart: React.FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <div className="w-1/2 border rounded shadow-md ml-4">
      <div className="bg-red-200 text-red-800 font-bold p-2">Your Cart</div>
      <div className="p-4">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">STT</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Price</th>
              <th className="border px-2 py-1">Quantity</th>
              <th className="border px-2 py-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-3">
                  Empty product in your cart
                </td>
              </tr>
            ) : (
              cartItems.map((item, index) => (
                <tr key={item.id}>
                  <td className="border px-2 py-1 text-center">{index + 1}</td>
                  <td className="border px-2 py-1">{item.name}</td>
                  <td className="border px-2 py-1 text-center">{item.price} USD</td>
                  <td className="border px-2 py-1 text-center">{item.quantity}</td>
                  <td className="border px-2 py-1 text-center">
                    <button className="bg-blue-500 text-white px-2 py-1 rounded mr-2">
                      Update
                    </button>
                    <button className="bg-red-500 text-white px-2 py-1 rounded">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cart;
