import React, { useEffect, useState } from 'react'
import AppContext from "./AppContext"
import axios from "axios";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";



const AppState = (props) => {

    // const url = "http://localhost:1000/api";

    const url = "https://mern-e-commerce-97gv.onrender.com/api";

    

    const [products, setProducts] = useState([])
    const [token, setToken] = useState([])
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [filteredData, setFilteredData] = useState([])
    const [user, setUser] = useState()
    const [cart, setCart] = useState([])
    const [reload, setReload] = useState(false)
    const [userAddress, setUserAddress] = useState("")

    useEffect(() => {

        const fetchProduct = async () => {
            const api = await axios.get(`${url}/product/all`, {
                headers: {
                    "Content-Type": "Application/json"
                },
                withCredentials: true
            })

            console.log(api.data.products);
            setProducts(api.data.products);
            setFilteredData(api.data.products);
            userProfile();
        }

        fetchProduct();
        userCart();
        getAddress();
    }, [token,reload])


    useEffect(() => {
        let lstoken = localStorage.getItem("token");
        if (lstoken) {
            setToken(lstoken)
            setIsAuthenticated(true);
        }
    }, [])


    //register user
    const register = async (name, email, password) => {
        const api = await axios.post(`${url}/user/register`, { name, email, password }, {
            headers: {
                "Content-Type": "Application/json"
            },
            withCredentials: true
        })
        // alert(api.data.message)

        toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        return api.data;
        // console.log("User register", api);

    };


    //login user
    const login = async (email, password) => {
        const api = await axios.post(`${url}/user/login`, { email, password }, {
            headers: {
                "Content-Type": "Application/json"
            },
            withCredentials: true
        })
        // alert(api.data.message)

        toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        // console.log("User login", api.data);
        setToken(api.data.token);
        setIsAuthenticated(true);
        localStorage.setItem('token', api.data.token)
        return api.data;

    };


    //logout user
    const logout = () => {
        setIsAuthenticated(false)
        setToken(" ")
        localStorage.removeItem('token')
        toast.success("Logout successfully...", {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

    }


    // user profile
    const userProfile = async () => {
        const api = await axios.get(`${url}/user/profile`, {
            headers: {
                "Content-Type": "Application/json",
                "Auth": token,
            },
            withCredentials: true,
        });
        // console.log("user profile",api.data);
        setUser(api.data.user);
    };


    //add to cart
    const addToCart = async (productId, title, price, qty, imgSrc) => {
            const api = await axios.post(`${url}/cart/add`, {productId, title, price, qty, imgSrc},{
                headers: {
                    "Content-Type": "Application/json",
                    Auth:token
                },
                withCredentials: true
            });
            setReload(!reload)

        //    console.log("my cart",api);
            toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

        };

    
        //user cart
        const userCart = async () => {
        const api = await axios.get(`${url}/cart/user`, {
            headers: {
                "Content-Type": "Application/json",
                "Auth": token,
            },
            withCredentials: true,
        });
        // console.log("user cart",api.data.cart);
        setCart(api.data.cart);
        // setUser("user cart ",api);
    };


    // remove item 
     const removeFromCart = async (productId, qty) => {
        const api = await axios.post(`${url}/cart/--qty`,{productId, qty}, {
            headers: {
                "Content-Type": "Application/json",
                "Auth": token,
            },
            withCredentials: true,
        });
          setReload(!reload);
          console.log("remove item from cart",api);
          toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

        // setCart(api.data.cart);
        // setUser("user cart ",api);
    };


    //--qty
     const decreaseQty = async (productId, qty) => {
        const api = await axios.post(`${url}/cart/--qty`,{productId, qty}, {
            headers: {
                "Content-Type": "Application/json",
                Auth: token,
            },
            withCredentials: true,
        });
          setReload(!reload);
          toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

        // console.log("user cart",api.data.cart);
        // setCart(api.data.cart);
        // setUser("user cart ",api);
    };

    // clear cart 
     const clearCart = async () => {
        const api = await axios.delete(`${url}/cart/clear`, {
            headers: {
                "Content-Type": "Application/json",
                "Auth": token,
            },
            withCredentials: true,
        });
          setReload(!reload);
        //   console.log("remove item from cart",api);
          toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

        // setCart(api.data.cart);
        // setUser("user cart ",api);
    };



    // add shipping address
     const shippingAddress = async (fullName, address, city, state, country, pincode, phoneNumber) => {
        const api = await axios.post(`${url}/address/add`,{fullName, address, city, state, country, pincode, phoneNumber}, {
            headers: {
                "Content-Type": "Application/json",
                "Auth": token,
            },
            withCredentials: true,
        });
          setReload(!reload);
        //   console.log("remove item from cart",api);
          toast.success(api.data.message, {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        return api.data;

        // setCart(api.data.cart);
        // setUser("user cart ",api);
    };

    //get user latest address
     const getAddress = async () => {
            const api = await axios.get(`${url}/address/get`, {
                headers: {
                    "Content-Type": "Application/json",
                    Auth:token
                },
                withCredentials: true
            })

            // console.log("user address",api.data.userAddress);
            setUserAddress(api.data.userAddress);
           
        }



    return (
        <AppContext.Provider value={{
            products,
            register,
            login,
            url,
            token,
            isAuthenticated,
            setIsAuthenticated,
            filteredData,
            setFilteredData,
            logout,
            user,
            addToCart,
            cart,
            decreaseQty,
            removeFromCart,
            clearCart,
            shippingAddress,
            userAddress,
        }}>{props.children}</AppContext.Provider>
    )
}

export default AppState