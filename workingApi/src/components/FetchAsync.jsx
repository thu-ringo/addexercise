import React, { useState } from 'react';

const FetchAsync = () => {
    const [products, setProducts] = useState([]);
    const apiUrl = 'http://localhost:3001/products';

    // 1. GET: Lấy dữ liệu demo dùng async/await
    const handleGet = async () => {
        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            setProducts(data);
            console.log('Fetched via async/await:', data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    // 2. POST: Thêm mới sản phẩm
    const handlePost = async () => {
        const newProduct = { name: `Async Product ${Date.now()}`, price: Math.floor(Math.random() * 1000) };
        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProduct),
            });
            const data = await response.json();
            console.log('Added via async/await:', data);
            handleGet(); // Tải lại danh sách
        } catch (error) {
            console.error('Error adding product:', error);
        }
    };

    // 3. PUT: Cập nhật sản phẩm
    const handlePut = async (id) => {
        const updatedProduct = { name: 'Updated Name (FetchAsync)', price: 750 };
        try {
            const response = await fetch(`${apiUrl}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProduct),
            });
            const data = await response.json();
            console.log('Updated via async/await:', data);
            handleGet();
        } catch (error) {
            console.error('Error updating product:', error);
        }
    };

    // 4. DELETE: Xóa sản phẩm
    const handleDelete = async (id) => {
        try {
            await fetch(`${apiUrl}/${id}`, {
                method: 'DELETE',
            });
            console.log('Deleted via async/await ID:', id);
            handleGet();
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    return (
        <div className="card">
            <h2>2. Fetch with Async/Await</h2>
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

export default FetchAsync;
