import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createProduct } from '../slicers/productSlicer';

function CreateProd() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(createProduct());
    }, [dispatch]);

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: '',
        image: 'https://via.placeholder.com/150'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('New Product Data:', formData);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px' }}>
            <h2>Create Product</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input name="name" placeholder="Product Name" onChange={handleChange} required />
                <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
                <input name="category" placeholder="Category" onChange={handleChange} required />
                <input name="stock" type="number" placeholder="Stock" onChange={handleChange} required />
                <input name="image" placeholder="Image URL" onChange={handleChange} />

                <button type="submit" style={{ cursor: 'pointer' }}>Add Product</button>
            </form>
        </div>
    );
}

export default CreateProd;