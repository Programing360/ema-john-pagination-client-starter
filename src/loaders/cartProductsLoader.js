import { getShoppingCart } from "../utilities/fakedb";

const cartProductsLoader = async () => {
    const storedCart = getShoppingCart();
    const storedCartData = Object.keys(storedCart)
    console.log(storedCartData)

    const loadedProducts = await fetch('http://localhost:5000/productsId', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(storedCartData)
    });
    const products = await loadedProducts.json();

    // if cart data is in database, you have to use async await

    // console.log(storedCart)
    const savedCart = [];

    for (const id in storedCart) {
        const addedProduct = products.find(pd => pd._id === id);
        if (addedProduct) {
            const quantity = storedCart[id];
            // console.log(addedProduct, quantity)
            addedProduct.quantity = quantity;
            savedCart.push(addedProduct);
        }
    }

    // if you need to send two things
    // return [products, savedCart]
    // another options
    // return { products, cart: savedCart }

    return savedCart;
}

export default cartProductsLoader;