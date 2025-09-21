import { createSlice } from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const initialState: Product[] = [
  { id: 1, name: "Pizza", price: 30, image: "https://via.placeholder.com/100" },
  { id: 2, name: "Hamburger", price: 15, image: "https://via.placeholder.com/100" },
  { id: 3, name: "Bread", price: 20, image: "https://via.placeholder.com/100" },
  { id: 4, name: "Cake", price: 10, image: "https://via.placeholder.com/100" },
];

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // sau này có thể thêm chức năng thêm/xóa sản phẩm
  },
});

export default productSlice.reducer;
