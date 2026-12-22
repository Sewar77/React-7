import {
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ControlPointIcon from "@mui/icons-material/ControlPoint";
import { useProducts } from "../../../../Hooks/useProducts";
import EditIcon from "@mui/icons-material/Edit";
import { useState } from "react";
import AddProductForm from "./AddProductForm";
export default function ManageProducts() {
  const { products, deleteProduct, updateProduct } = useProducts();
  // states for delete
  const [openModalConfirmDelete, setOpenModalConfirmDelete] = useState(false);
  const [productIdToDelet, setProductIdToDelete] = useState(null);
  // state to control the form status for the add
  const [openAddForm, setOpenAddForm] = useState(false);
  // states for update
  const [newData, setNewData] = useState({});
  const [openEditModal, setOpenEditModal] = useState(false);

  return (
    <>
      <Box>
        <Typography variant="h2">Manage Products</Typography>
        <Divider>Here to Manege Products</Divider>
        <Box
          sx={{
            textAlign: "justify",
            mx: 3,
          }}
        >
          <Tooltip title="Add New Products">
            <Button
              variant="contained"
              color="info"
              onClick={() => setOpenAddForm(!openAddForm)}
            >
              <ControlPointIcon />
            </Button>
          </Tooltip>
        </Box>
        <Box sx={{ my: 5 }}>
          {openAddForm && <AddProductForm setOpenAddForm={setOpenAddForm} />}
        </Box>
        <TableContainer
          sx={{
            my: 4,
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Descirpiotn</TableCell>
                <TableCell>Prie</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {products.map((product, idx) => {
                return (
                  <TableRow>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{product.description}</TableCell>
                    <TableCell>{product.price}</TableCell>
                    <TableCell>{product.quantity}</TableCell>
                    <TableCell>
                      <Tooltip title="Delete Product">
                        <Button
                          sx={{ mr: 2 }}
                          variant="contained"
                          color="error"
                          onClick={() => (
                            setOpenModalConfirmDelete(true),
                            setProductIdToDelete(product.id)
                          )}
                        >
                          <DeleteIcon />
                        </Button>
                      </Tooltip>
                      <Tooltip title="Edit Product">
                        <Button
                          variant="contained"
                          color="warning"
                          onClick={() => (
                            setOpenEditModal(true),
                            setNewData(product)
                          )}
                        >
                          <EditIcon />
                        </Button>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      {/* //delete modal */}
      <Modal
        open={openModalConfirmDelete}
        onClose={() => setOpenModalConfirmDelete(false)}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "2px solid #000",
            borderRadius: 5,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" component="h2">
            Confirm Delete
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Are You Sure You Want to Delete This Product?
          </Typography>
          <Button
            variant="contained"
            color="error"
            onClick={() => (
              deleteProduct(productIdToDelet),
              setOpenModalConfirmDelete(false),
              setProductIdToDelete(null)
            )}
          >
            Delete
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => (
              setOpenModalConfirmDelete(false),
              setProductIdToDelete(null)
            )}
          >
            Cancel
          </Button>
        </Box>
      </Modal>

      {/* edit modal */}
      <Modal open={openEditModal} onClose={() => setOpenEditModal(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "2px solid #000",
            borderRadius: 5,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" component="h2">
            Update Product
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              p: 4,
            }}
          >
            <TextField
              label="Enter Product Name"
              value={newData.name}
              onChange={(e) => setNewData({ ...newData, name: e.target.value })}
            />
            <TextField
              label="Enter Product Description"
              value={newData.description}
              onChange={(e) =>
                setNewData({ ...newData, description: e.target.value })
              }
            />
            <TextField
              label="Enter Product Price"
              type="number"
              value={newData.price}
              onChange={(e) =>
                setNewData({ ...newData, price: e.target.value })
              }
            />
            <TextField
              label="Enter Product Quantity"
              type="number"
              value={newData.quantity}
              onChange={(e) =>
                setNewData({ ...newData, quantity: e.target.value })
              }
            />
          </Box>

          <Button
            variant="contained"
            color="error"
            onClick={() => {
              (updateProduct(newData.id, newData), setOpenEditModal(false));
            }}
          >
            Update
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => setOpenEditModal(false)}
          >
            Cancel
          </Button>
        </Box>
      </Modal>
    </>
  );
}
