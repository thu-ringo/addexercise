import { useState, useCallback, useMemo } from "react";
import SearchBar from "./components/SearchBar";
import ToyList from "./components/ToyList";
import Cart from "./components/Cart";

import toy1 from "./assets/robot.webp";
import toy2 from "./assets/car.webp";
import toy3 from "./assets/teddy.webp";
import toy4 from "./assets/doll.webp";
import toy5 from "./assets/lego.webp";

const toys = [
  { id: 1, name: "Robot", price: 100, image: toy1 },
  { id: 2, name: "Car", price: 80, image: toy2 },
  { id: 3, name: "Bear", price: 120, image: toy3 },
  { id: 4, name: "Doll", price: 90, image: toy4 },
  { id: 5, name: "Lego", price: 200, image: toy5 },
];

function App() {
  // useState: lưu trạng thái giỏ hàng và text tìm kiếm
  // Khi state thay đổi, React render lại UI tương ứng
  const [cart, setCart] = useState([]);
  const [searchText, setSearchText] = useState("");

  // useCallback: thêm đồ chơi
  const onAdd = useCallback((toy) => {
    setCart(prev => [
      ...prev,
      { ...toy, cartId: Date.now() } // id riêng cho cart
    ]);
  }, []);


  // useCallback: xoá đồ chơi
  const onRemove = useCallback((cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  }, []);

  // useMemo: lọc danh sách đồ chơi theo searchText
  const filteredToys = useMemo(() => {
    return toys.filter(toy =>
      toy.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText]);


  return (
    <>
      <h2>Toy Store</h2>
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />
      <ToyList toys={filteredToys} onAdd={onAdd} />

      <Cart cart={cart} onRemove={onRemove} />
    </>
  );
}

export default App;
