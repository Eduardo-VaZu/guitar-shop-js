import { useState, useEffect, useMemo } from 'react'
import { db } from '../data/db.js'

export const useCart = () => {
    const initLocalStorage = () => {
        const localCart = JSON.parse(localStorage.getItem('cart'))
        return localCart || []
    }

    const [data] = useState(db)
    const [cart, setCart] = useState(initLocalStorage)

    const addToCart = (item) => {
        setCart(prev => {
            return [...prev, { ...item, quantity: 1 }]
        })
    }

    const incrementQuantity = (id) => {
        setCart(prev => prev.map(prevCart => prevCart.id === id && prevCart.quantity < 5
            ? { ...prevCart, quantity: (prevCart.quantity ?? 1) + 1 }
            : prevCart))
    }

    const incremtAuxiliar = (id, item) => {
        const exists = cart.find(prevCart => prevCart.id === id)
        if (exists) {
            incrementQuantity(id)
        } else {
            addToCart(item)
        }
    }

    const reduceQuantity = (id) => {
        setCart(prev => prev.map(prevCart => prevCart.id === id
            ? { ...prevCart, quantity: (prevCart.quantity ?? 1) - 1 }
            : prevCart)
            .filter(prevCart => (prevCart.quantity ?? 0) > 0))
    }

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(prevCart => prevCart.id !== id))
    }

    const removeAllCart = () => {
        setCart([])
    }

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    const isEmpty = useMemo(() => cart.length === 0, [cart])
    const totalPrice = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart])

    return {
        data,
        cart,
        addToCart,
        incrementQuantity,
        reduceQuantity,
        removeFromCart,
        removeAllCart,
        incremtAuxiliar,
        isEmpty,
        totalPrice,
    }
}

