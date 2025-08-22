import React, { createContext, useEffect, useState } from 'react';

// Create the context
export const ShopContext = createContext(null);

// Default cart with item ids (0 to 300) initialized to 0
const getDefaultCart = () => {
    let cart = {};
    for (let i = 0; i <= 300; i++) {
        cart[i] = 0;
    }
    return cart;
};

// Context Provider component
const ShopContextProvider = (props) => {
    const [all_products, setAll_Products] = useState([]);
    const [cartItems, setCartItems] = useState(getDefaultCart());

    // Fetch all products when component mounts
   useEffect(() => {
    fetch('http://localhost:4000/allproducts')
        .then((response) => response.json())
        .then((data) => setAll_Products(data));

    if (localStorage.getItem('auth-token')) {
        fetch('http://localhost:4000/getcart', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'auth-token': localStorage.getItem('auth-token'),
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}) // ✅ empty JSON object 
        })
            .then((response) => response.json())
            .then((data) => {
                console.log("Cart Data Retrieved:", data); // cart data retrieved 
                setCartItems(data);
            })
            .catch((error) => console.error("Error fetching cart:", error));
    }
}, []);


    // Add item to cart
    const addToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));

        console.log("Adding item to cart:", itemId);

        if (localStorage.getItem('auth-token')) {
            fetch('http://localhost:4000/addtocart', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'auth-token': localStorage.getItem('auth-token'),
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ itemId }),
            })
                .then((response) => response.json())
                .then((data) => console.log('Server response:', data))
                .catch((error) => console.error('Error adding to cart:', error));
        }
    };

    // Remove item from cart
    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        if(localStorage.getItem('auth-token')){
             fetch('http://localhost:4000/removefromcart', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'auth-token': localStorage.getItem('auth-token'),
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ itemId }),
            })
                .then((response) => response.json())
                .then((data) => console.log('Server response:', data))
                .catch((error) => console.error('Error adding to cart:', error));
        }
    };

    // Calculate total cart amount
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = all_products.find(product => product.id === Number(item));
                if (itemInfo) {
                    totalAmount += itemInfo.new_price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    // Count total items in cart
    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    };

    // The value provided to all children using this context
    const contextValue = {
        getTotalCartItems,
        getTotalCartAmount,
        cartItems,
        addToCart,
        removeFromCart,
        all_products,
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
