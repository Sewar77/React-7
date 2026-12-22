import { useState } from "react";
import toast from "react-hot-toast";
export const useProducts = () => {
    const [products, setProducts] = useState(
        () => JSON.parse(localStorage.getItem("products")) || [],
    );
    // read

    // create, delete, edit

    const deleteProduct = (id) => {
        try {
            const newProducts = products.filter((prod) => prod.id !== id);
            setProducts(newProducts);
            localStorage.setItem("products", JSON.stringify(newProducts));
            toast.success("Prouct Deleted Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    const addProduct = ({ name, description, price, quantity }) => {
        try {
            if (!name || !price || !quantity) {
                toast.error("please add name, price, quanityt");
                return;
            }
            if (price <= 0 || quantity < 0) {
                toast.error(
                    "price must be valid intgier number, and quantity a positivr valid number",
                );
                return;
            }
            const newProduct = {
                name,
                description,
                price,
                quantity,
                id: Date.now(),
            };
            const newProducts = [...products, newProduct];
            setProducts(newProducts);
            localStorage.setItem("products", JSON.stringify(newProducts));
            toast.success("Product added successfully");
        } catch (error) {
            console.log(error);
        }
    };

    const updateProduct = (id, newData) => {
        // always the edit function takes id and new data
        try {
            const newProducts = products.map((prod) =>
                prod.id === id
                    ? {
                        ...prod,
                        name: newData.name || prod.name,
                        description: newData.description || prod.description,
                        price: newData.price || prod.price,
                        quantity: newData.quantity || prod.quantity,
                    }
                    : prod,
            );
            setProducts(newProducts);
            localStorage.setItem("products", JSON.stringify(newProducts));
            toast.success("Products Updated Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    return { products, deleteProduct, addProduct, updateProduct };
};
