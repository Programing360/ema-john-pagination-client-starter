import React, { useEffect, useState } from 'react';
import { addToDb, deleteShoppingCart, getShoppingCart } from '../../utilities/fakedb';
import Cart from '../Cart/Cart';
import Product from '../Product/Product';
import './Shop.css';
import { Link, useLoaderData } from 'react-router-dom';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [perPage, setPerPage] = useState(10)
    const [currentPage, setCurrentPage] = useState(0)
    const [allData, setAllData] = useState(0)
    const cart = useLoaderData()
    const [carts, setCarts] = useState(cart)


    // const ids = Object.keys(storedCart)
    // console.log(cart,products)
    // const itemPerpage = 10
    // const savedCart = useLoaderData()
    // const allData = 76


    console.log(cart,carts)
    const numberOfPage = Math.ceil(allData / perPage)

    const pages = [...Array(numberOfPage).keys()]


    const handlePerPage = e => {
        const val = parseInt(e.target.value)
        setPerPage(val)
        setCurrentPage(0)
        // console.log(val)
    }


    const handlePrevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1)
        }
    }


    const handleNextPage = () => {
        if (currentPage < pages.length - 1) {
            setCurrentPage(currentPage + 1)
        }
    }
    // for (let i = 0; i < numberOfPage; i++) {
    //     card.push(i)
    // }



    useEffect(() => {
        fetch(`http://localhost:5000/products?page=${currentPage}&size=${perPage}`)
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [currentPage]);


    useEffect(() => {
        fetch('http://localhost:5000/totalProduct')
            .then(res => res.json())
            .then(data => {
                setAllData(data.allData)
                console.log(data)
            })

    }, [])

    // useEffect(() => {
        
    // },[])
    // useEffect(() => {
    //         const storedCartIds = getShoppingCart();
    //         const storedCart = Object.keys(storedCartIds)
    //         // console.log(storedCart)
    //     const savedCart = [];
    //     // step 1: get id of the addedProduct
    //     for (const id of storedCart) {
    //         // step 2: get product from products state by using id
    //         // console.log(id)
    //         const addedProduct = products.find(product => String(product._id) === String(id))
    //         // console.log(addedProduct)
    //         if (addedProduct) {
    //             // step 3: add quantity
    //             const quantity = storedCart[id];
    //             addedProduct.quantity = quantity;
    //             // step 4: add the added product to the saved cart
    //             savedCart.push(addedProduct);
    //         }
    //         // console.log('added Product', addedProduct)
    //     }
    //     // step 5: set the cart
    //     setCarts(savedCart);
    // }, [products])

    const handleAddToCart = (product) => {
        // cart.push(product); '
        let newCart = [];
        // const newCart = [...cart, product];
        // if product doesn't exist in the cart, then set quantity = 1
        // if exist update quantity by 1
        const exists = cart.find(pd => pd._id === product._id);
        if (!exists) {
            product.quantity = 1;
            newCart = [...cart, product]
            console.log(newCart)
        }
        else {
            exists.quantity = exists.quantity + 1;
            const remaining = cart.filter(pd => pd._id !== product._id);
            newCart = [...remaining, exists];
            console.log(product,cart, exists,remaining)
        }

        setCarts(newCart);
        addToDb(product._id);
    }

    const handleClearCart = () => {
        setCarts([]);
        deleteShoppingCart();
    }
    console.log(products)
    return (
        <div className='shop-container'>
            <div className="products-container">
                {
                    products.map(product => <Product
                        key={product._id}
                        product={product}
                        handleAddToCart={handleAddToCart}
                    ></Product>)
                }
            </div>
            <div className="cart-container">
                <Cart
                    cart={carts}
                    handleClearCart={handleClearCart}
                >
                    <Link className='proceed-link' to="/orders">
                        <button className='btn-proceed'>Review Order</button>
                    </Link>
                </Cart>
            </div>
            <div className='pagination'>
                <p>Current page:{currentPage}</p>
                <button onClick={handlePrevPage}>Prev</button>
                {
                    pages.map(page => <button
                        className={currentPage === page ? 'selected' : undefined}
                        onClick={() => setCurrentPage(page)}
                        key={page}>{page}</button>)
                }
                <button onClick={handleNextPage}>Next</button>
                <select defaultValue={perPage} onChange={handlePerPage} name="" id="">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                </select>
            </div>
        </div>
    );
};

export default Shop;