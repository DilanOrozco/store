import { useState } from "react"
import { useContext } from "react"
import  ProductContext  from "./context/productContext"

import React from 'react'

const Products = ({ productName, productPrice }) => {
    const [productQuantity, setProductQuantity] = useState(0);
    const { setTotalProducts, setTotalPrice } = useContext(ProductContext);

    const incrementQuantity = () => {
        setProductQuantity(productQuantity + 1)
        setTotalProducts(prevTotal => prevTotal + 1)
        setTotalPrice(prevPrice => prevPrice + productPrice)
    }


    const decrementQuantity = () => {
        if (productQuantity > 0) {
            setProductQuantity(productQuantity - 1)
            setTotalProducts(prevTotal => prevTotal - 1)
            setTotalPrice(prevPrice => prevPrice - productPrice)
        }
    }


    return (
        <div className="bg-white rounded-mb p-6 shadow-md">
            <h3 className="text-xl font-semibold">{productName}</h3>
            <p className="text-gray-600">${productPrice}</p>
            <div className="space-x-4 mt-4">
                <button onClick={decrementQuantity} className="button border rounded-md p-2 font-semibold hover:cursor-pointer hover:bg-gray-200">-</button>
                <span className="p-2 font-semibold">{productQuantity}</span>
                <button onClick={incrementQuantity} className="button border rounded-md p-2 font-semibold hover:cursor-pointer hover:bg-gray-200">+</button>
            </div>
        </div>

    )
}

export default Products
