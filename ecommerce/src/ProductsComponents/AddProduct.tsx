import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import react, { useState } from 'react'
import api from '../api';
import { Product } from '../Models/product';


export default function AddProduct() {

      const [items, setitems] = useState<Product[]>([]);
      const [form, setForm] = useState({ name: '', price: '', description: '', stock: '' });
      const [error, setError] = useState('');
    

        const loadProducts = async () => {
            const res = await api.get('/products');
            setitems(res.data);
        };

        const add = async (e) => {
            e.preventDefault();
            setError('');
            try {
            await api.post('/products', { name: form.name, price: Number(form.price), description: form.description, stock: Number(form.stock) });
            setForm({ name: '', price: '' , description: '', stock: ''  });
            loadProducts();
            } catch (e) {
            setError(e?.response?.data?.error || 'Failed to add');
            }
        };


      return(
        <div>
             <h3>Add Product</h3>
                <form onSubmit={add}>
                    <Grid container spacing={1} >
                    <Grid size={10} >
                        <p>Product Name</p> <TextField id="name" type="string" size="small" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    </Grid>
                    <Grid size={10}>
                        <p>Product Description</p> <TextField id="description" type="multiline" size="small" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                    </Grid>
                    <Grid size={10}>
                        <p>Price</p> <TextField id="price" type="number" size="small" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                    </Grid>
                    <Grid size={10}>
                        <p>Stock</p> <TextField id="stock" type="number" size="small" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
                    </Grid>

                    <Grid size={10}>
                        <Button type="submit" variant="contained">Save</Button>
                    </Grid>
                    </Grid>
                </form>
        </div>
      )
}