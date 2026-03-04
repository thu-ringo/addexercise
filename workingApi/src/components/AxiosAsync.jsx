import React, { useState } from 'react';
import axios from 'axios';

const AxiosAsync = () => {
    const [products, setProducts] = useState([]);
    const apiUrl = 'http://localhost:3001/products';

    // 1. GET: Lấy dữ liệu dùng axios
    const handleGet = async () => {
        try {
            const response = await axios.get(apiUrl);
            setProducts(response.data);
            console.log('Fetched via Axios:', response.data);
        } catch (error) {
            console.error('Error fetching data with axios:', error);
        }
    };

    // 2. POST: Thêm mới sản phẩm
    const handlePost = async () => {
        const newProduct = { name: `Axios Product ${Date.now()}`, price: Math.floor(Math.random() * 1000) };
        try {
            const response = await axios.post(apiUrl, newProduct);
            console.log('Added via Axios:', response.data);
            handleGet();
        } catch (error) {
            console.error('Error adding product with axios:', error);
        }
    };

    // 3. PUT: Cập nhật sản phẩm
    const handlePut = async (id) => {
        const updatedProduct = { name: 'Updated Name (AxiosAsync)', price: 1200 };
        try {
            const response = await axios.put(`${apiUrl}/${id}`, updatedProduct);
            console.log('Updated via Axios:', response.data);
            handleGet();
        } catch (error) {
            console.error('Error updating product with axios:', error);
        }
    };

    // 4. DELETE: Xóa sản phẩm
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${apiUrl}/${id}`);
            console.log('Deleted via Axios ID:', id);
            handleGet();
        } catch (error) {
            console.error('Error deleting product with axios:', error);
        }
    };

    return (
        <div className="card">
            <h2>3. Axios with Async/Await</h2>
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

export default AxiosAsync;
