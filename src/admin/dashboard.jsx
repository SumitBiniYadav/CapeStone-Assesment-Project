import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteProduct, getUser } from '../slicers/productSlicer';

function ProductDashboard() {
    const cardStyle = {
        border: '1px solid #ddd',
        padding: '15px',
        borderRadius: '8px',
        flex: 1,
        backgroundColor: '#f9f9f9'
    };

    const statStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        margin: '10px 0 0'
    };

    const padding = {
        padding: '12px 8px'
    };

    const editBtnStyle = {
        marginRight: '10px',
        padding: '5px 10px',
        cursor: 'pointer',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '4px'
    };

    const deleteBtnStyle = {
        padding: '5px 10px',
        cursor: 'pointer',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '4px'
    };

    const { products } = useSelector((state) => state.product);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        dispatch(getUser());
    }, [dispatch]);

    const totalStock = products?.reduce((sum, item) => sum + (Number(item.stock) || 0), 0) || 0;
    const totalValue = products?.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.stock) || 0)), 0) || 0;

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            dispatch(deleteProduct(id));
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>Inventory Dashboard</h1>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <div style={cardStyle}>
                    <h3>Total Products</h3>
                    <p style={statStyle}>{products?.length || 0}</p>
                </div>
                <div style={cardStyle}>
                    <h3>Items in Stock</h3>
                    <p style={statStyle}>{totalStock}</p>
                </div>
                <div style={cardStyle}>
                    <h3>Inventory Value</h3>
                    <p style={statStyle}>₹{totalValue.toLocaleString()}</p>
                </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid #ddd' }}>
                        <th style={padding}>Image</th>
                        <th style={padding}>Product</th>
                        <th style={padding}>Category</th>
                        <th style={padding}>Price</th>
                        <th style={padding}>Stock</th>
                        <th style={padding}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products?.map((prod) => (
                        <tr key={prod.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={padding}>
                                <img src={prod.image} alt={prod.name} width="40" height="40" style={{ borderRadius: '4px', objectFit: 'cover' }} />
                            </td>
                            <td style={padding}><strong>{prod.name}</strong></td>
                            <td style={padding}>{prod.category}</td>
                            <td style={padding}>₹{prod.price}</td>
                            <td style={padding}>{prod.stock}</td>
                            <td style={padding}>
                                <button onClick={() => navigate(`/edit/${prod.id}`)} style={editBtnStyle}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(prod.id)} style={deleteBtnStyle}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductDashboard;