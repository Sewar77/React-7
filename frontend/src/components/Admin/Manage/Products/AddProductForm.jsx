import {
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useProducts } from "../../../../Hooks/useProducts";
export default function AddProductForm({ setOpenAddForm }) {
  const { addProduct } = useProducts();
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    quantity: 0,
  });
  const handleSubmit = () => {
    addProduct(productData);
    setOpenAddForm(false);
  };
  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            p: 4,
          }}
        >
          <TextField
            label="Enter Product Name"
            value={productData.name}
            onChange={(e) =>
              setProductData({ ...productData, name: e.target.value })
            }
            required
          />
          <TextField
            label="Enter Product Description"
            type="email"
            value={productData.description}
            onChange={(e) =>
              setProductData({ ...productData, description: e.target.value })
            }
          />
          <TextField
            label="Enter Product Price"
            type="number"
            value={productData.price}
            onChange={(e) =>
              setProductData({ ...productData, price: e.target.value })
            }
            required
          />
          <TextField
            label="Enter Product Quantity"
            type="number"
            value={productData.quantity}
            onChange={(e) =>
              setProductData({ ...productData, quantity: e.target.value })
            }
            required
          />

          <Button
            type="submit"
            variant="contained"
            onClick={() => handleSubmit()}
          >
            Add Product
          </Button>
        </Paper>
      </Container>
    </>
  );
}
