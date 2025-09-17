import React from "react";
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Paper from '@mui/material/Paper';
import { useEffect, useState } from "react";
import api from '../api';
import { Product } from "../Models/product";
import { TextField, Button, Grid } from '@mui/material';


const paginationModel = { page: 0, pageSize: 3 };

export default function ProductList() {

  const [items, setitems] = useState<Product[]>([]);
  const [form, setForm] = useState({ name: '', price: '' });
  const [error, setError] = useState('');

  const loadProducts = async () => {
    const res = await api.get('/products');
    setitems(res.data);
  };

  const add = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/products', { name: form.name, price: Number(form.price) });
      setForm({ name: '', price: '' });
      loadProducts();
    } catch (e) {
      setError(e?.response?.data?.error || 'Failed to add');
    }
  };

 const removeProduct = async (id) => {

  try {
    await api.delete(`/products/${id}`);
    alert(`Product removed successfully !...`)
    loadProducts(); // Refresh the product list after deletion
  } catch (e) {
    setError(e?.response?.data?.error || 'Failed to delete');
  }
};

const columns: GridColDef[] = [
  { field: 'ProductID', headerName: 'ID', width: 70, type: 'number' },
  { field: 'Name', headerName: 'Product Name', width: 250 },
  { field: 'Description', headerName: 'Product Description', width: 200 },
  { field: 'Price', headerName: 'Price', width: 110, type: 'number' },
  { field: 'Stock', headerName: 'Stock', width: 80, type: 'number' },
  {
    field: 'action',
    headerName: 'Action',
    width: 200,
    renderCell: (params) => {
      const handleEdit = () => {
        alert(`Editing row with ID: ${params.id}`);
       
        // Implement your edit logic here, using params.row for data
      };

      const handleDelete = () => {
      //  alert(`Deleting row with ID: ${params.id}`);
         removeProduct(params.id);
        // Implement your delete logic here, using params.id
      };

      return (
        <>
          <Button variant="contained" color="primary" size="small" onClick={handleEdit}>
            Edit
          </Button>
          <Button variant="contained" color="secondary" size="small" style={{ marginLeft: 8 }} onClick={handleDelete}>
            Delete
          </Button>
        </>
      );
    },
  },
]
  useEffect(() => {
    loadProducts();
  }, []);


  return (
    <div style={{ padding: 16 }}>
      <h2>Products</h2>
      <Paper sx={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={items}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[5, 10]}
          getRowId={(row) => row.ProductID}
         // checkboxSelection
          sx={{ border: 0 }}        
        />
      </Paper>
    </div>

     
  )
  //  setInterval(() => {
  //      alert("calling");
  //      loadProducts()
  //   }, 1);
}

