import { useState } from "react";
import toast from "react-hot-toast";

export const useUsers = () => {
    // all users from local storage
    const [users, setUsers] = useState(() =>
        JSON.parse(localStorage.getItem("users")),
    );
    // add
    const addNewUser = ({ userData }) => {
        try {
            if (
                !userData.name ||
                !userData.email ||
                !userData.password ||
                !userData.role
            ) {
                toast.error("please fill all the required feilds!");
                return;
            }
            // b- invalid data
            if (userData.name.length <= 3 || userData.name.length >= 100) {
                toast.error("name must be more than 3 char and less than 100 char");
                return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,70}$/; // xxx@xxx.xxx
            if (!emailRegex.test(userData.email)) {
                toast.error("invalid email. ");
                return;
            }
            const passwordRegex =
                /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
            if (!passwordRegex.test(userData.password)) {
                toast.error(
                    "password must coaint at least one uletter uppercase, one letter lower case, one sybmbol and one number, and min ength 8",
                );
                return;
            }
            const isExist = users.find((user) => user.email === userData.email);
            if (isExist) {
                toast.error("email already exist, ask user to login");
                return;
            }
            // 4- if exist => login
            const newUser = {
                name: userData.name,
                email: userData.email,
                password: userData.password,
                role: userData.role, // default admin
                id: Date.now(),
            };
            // store the newUser in state AND in localstorage
            const newUsers = [...users, newUser];
            setUsers(newUsers);
            localStorage.setItem("users", JSON.stringify(newUsers));
            toast.success("User Added Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    const deleteUser = (id) => {
        // delete and update always use ID
        try {
            const newUsers = users.filter((user) => user.id !== id);
            setUsers(newUsers);
            localStorage.setItem("users", JSON.stringify(newUsers));
            toast.success("User Deleted Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    const updateUserRole = (id, newRole) => {
        // always the edit function takes id and new data
        try {
            if (!newRole) {
                newRole = "user"
            }
            const newUsers = users.map((user) =>
                user.id === id ? { ...user, role: newRole } : user,
            );
            setUsers(newUsers);
            localStorage.setItem("users", JSON.stringify(newUsers));
            toast.success("User Updated Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    return { users, addNewUser, deleteUser, updateUserRole };
};
