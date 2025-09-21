import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { updateQuantity, removeFromCart } from "../store/cartSlice";

const Cart: React.FC = () => {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-4 border w-1/2">
      <h2 className="font-bold text-xl mb-2">Your Cart</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => (
            <tr key={item.id} className="border-t">
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.price} USD</td>
              <td>
                <input
                  type="number"
                  value={item.quantity}
                  min={1}
                  onChange={(e) =>
                    dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))
                  }
                  className="w-16 border px-1"
                />
              </td>
              <td>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="mt-2 font-bold text-lg">Total: {total} USD</h3>
    </div>
  );
};

export default Cart;
