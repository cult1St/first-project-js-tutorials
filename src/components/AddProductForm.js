import React, { useState } from 'react'

const AddProductForm = ({ createProduct }) => {
    const [formData, setFormData] = useState({
        name: '',
        amount: ''
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        createProduct(formData);
        setFormData({
            name: '',
            amount: ''
        })
    }
    return (
        <form onSubmit={handleSubmit}>
            <div className='row'>
                <div className='col-md-4'>
                    <label>Product Name</label>
                    <input className='form-control' name='name' onChange={handleChange} value={formData.name} />
                </div>
                <div className='col-md-4'>
                    <label>Product Amount</label>
                    <input className='form-control' name='amount' onChange={handleChange} value={formData.amount} />
                </div>
                <div className='col-md-4'>
                    <button type='submit' className='btn btn-primary mt-4' >Create Product</button>
                </div>
            </div>
        </form>
    )
}

export default AddProductForm