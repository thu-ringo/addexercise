import React, { useState } from 'react';

const FetchThen = () => {
  const [products, setProducts] = useState([]);
  const apiUrl = 'http://localhost:3001/products';

  // 1. GET: Lấy dữ liệu demo dùng .then()
  const handleGet = () => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        console.log('Fetched via .then():', data);
      })
      .catch((error) => console.error('Error fetching data:', error));
  };

  // 2. POST: Thêm mới sản phẩm
  const handlePost = () => {
    const newProduct = { name: `Product ${Date.now()}`, price: Math.floor(Math.random() * 1000) };
    
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Added via .then():', data);
        handleGet(); // Tải lại danh sách sau khi thêm
      })
      .catch((error) => console.error('Error adding product:', error));
  };

  // 3. PUT: Cập nhật sản phẩm (ví dụ cập nhật id '1')
  const handlePut = (id) => {
    const updatedProduct = { name: 'Updated Name (FetchThen)', price: 500 };

    fetch(`${apiUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProduct),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Updated via .then():', data);
        handleGet(); // Tải lại danh sách sau khi sửa
      })
      .catch((error) => console.error('Error updating product:', error));
  };

  // 4. DELETE: Xóa sản phẩm
  const handleDelete = (id) => {
    fetch(`${apiUrl}/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        console.log('Deleted via .then() ID:', id);
        handleGet(); // Tải lại danh sách sau khi xóa
      })
      .catch((error) => console.error('Error deleting product:', error));
  };

  return (
    <div className="card">
      <h2>1. Fetch with .then()</h2>
      <div className="button-group">
        <button className="btn-get" onClick={handleGet}>Lấy dữ liệu (GET)</button>
        <button className="btn-post" onClick={handlePost}>Thêm mới (POST)</button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <button className="btn-put" onClick={() => handlePut(item.id)}>Sửa</button>
                <button className="btn-delete" onClick={() => handleDelete(item.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FetchThen;
