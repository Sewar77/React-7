import { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";




export const useAuth = () => {
    // functions for auth
    // register, login, logout, currentUser
    // return for all function and state in the hook
    //state to store/read users
    const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")) || []);
    // group of data is [] => users
    // one data is {} => user

    const [currentUser, setCurrentUser] = useState(() =>
        JSON.parse(localStorage.getItem("currentUser")) || {},
    );
    const navigate = useNavigate()
    const register = ({ userData }) => {
        // buisniss logic
        // 1- read data => (name, email, password, confirm password, ) done
        // 2- validation
        // a- if none
        if (
            !userData.name ||
            !userData.email ||
            !userData.password ||
            !userData.confirmPassword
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
        if (userData.password !== userData.confirmPassword) {
            toast.error("passwords do not match!");
            return;
        }
        // user experince
        // 3- check if email already exist
        const isExist = users.find(user => user.email === userData.email)
        if (isExist) {
            toast.error("email already exist, please login")
            return
        }
        // 4- if exist => login
        const newUser = {
            name: userData.name,
            email: userData.email,
            password: userData.password,
            role: "user", // default admin
            id: Date.now()
        }
        const admin = {
            name: "admin",
            email: "admin@admin.com",
            password: "Sewar77@",
            role: "admin", // default admin
            id: Date.now()
        }
        setUsers([...users, admin])

        // store the newUser in state AND in localstorage 
        const newUsers = [...users, newUser]
        setUsers(newUsers)
        localStorage.setItem("users", JSON.stringify(newUsers))
        toast.success("account created succesfullt, you can login")
        navigate('/login')
        // 5- save
    };

    const login = ({ email, password }) => {
        try {
            if (!email || !password) {
                toast.error("please fill all fields!");
                return;
            }
            const isExsit = users.find((user) => user.email === email);
            if (!isExsit) {
                toast.error("you dont have an account!");
                return;
            }
            // in case the user exist, all user info will be store in isexist.
            if (isExsit.password !== password) {
                toast.error("password is not correct");
                return;
            }
            // store it inside state and the local storage
            setCurrentUser(isExsit);
            localStorage.setItem("currentUser", JSON.stringify(isExsit));
            toast.success("login successfully");
            //check role, if role is user, go to user pages.
            // if role is admin, go to admin dashboard.
            if (isExsit.role === "user") {
                navigate("/");
            } else if (isExsit.role === "admin") {
                navigate("/admin/dashboard");
            }
        } catch (error) {
            toast.error(error);
            console.log(error);
            // syntax error
            // api error
        }
    };
    const logout = () => {
        try {
            localStorage.removeItem("currentUser");
            toast.success("logout successfully");
            navigate("/");
            setCurrentUser(null);
        } catch (error) {
            toast.error(error);
            console.log(error);
            return;
            // syntax error
            // api error
        }
    };

    return { register, login, logout, currentUser };
};
