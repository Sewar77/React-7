import toast from "react-hot-toast"

export const useAuth = () => {
    // functions for auth
    // register, login, logout, currentUser
    // return for all function and state in the hook 

    const register = () => {
        // buisniss logic 
        toast.success("register function in hook work")
    }

    const login = () => {

    }




    return { register, login }
}