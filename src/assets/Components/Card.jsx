import axios from "axios";
import { useState, useEffect } from "react";
import QuantitySpinner from "./QuantitySpinner";


function Card({onAddToCart}) {
    const [product, setProduct] = useState([]);
    const [quantities, setQuantities] = useState({});



    const AddToCart = (pdu) => {
        const qty = getSelectedQuantity(pdu.productId);

        if (onAddToCart) {
            onAddToCart(pdu, qty);
            console.log(`Product ${pdu.productName} added with quantity ${qty}.`);
        }
    };

    const BuyNow = (productId) => {

        const qty = getSelectedQuantity(productId);
        const url = `http://localhost:8888/product/setQuantity/${qty}?id=${productId}`;
        alert("Thank you for purchasing the product!");
        axios.post(url, {})
            .then(res => {
                console.log("Quantity updated successfully:", res.data);
                fetchProducts();
            })
            .catch(err => console.error("Error during purchase:", err));
    };

    const handleQuantityChange = (productId, newQuantity) => {
        setQuantities(prevQuantities => ({
            ...prevQuantities,
            [productId]: newQuantity,
        }));
    };

    const getSelectedQuantity = (productId) => {
        return quantities[productId] || 1;
    };
    const fetchProducts = () => {
        axios.get("http://localhost:8888/product/getAll")
            .then(res => {
                setProduct(res.data);
                console.log(res.data);
            })
            .catch(err => {
                console.log(err);
            });
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    if (product.length == 0) {
        return (
            <>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Products are loading</p>
            </>

        );

    }



















    return (
        <>
            <div className="container mt-4">
                {/* <div class="alert alert-info d-flex justify-content-between align-items-center mb-4">
                     <span>🛒 Items in Cart: <strong>{cart.reduce((total, item) => total + item.quantity, 0)}</strong> ({cart.length} unique items)</span>
                    <button className="btn btn-warning" onClick={BuyAllInOnce} disabled={cart.length === 0}>
                        Buy All ({cart.length})
                    </button>
                </div> */}
                <div className="row">
                    {product.map((pdu) => (
                        <div className="col-md-4 mb-4" key={pdu.productId}>
                            <div className="card h-100">
                                <div className="card-body">
                                    <h5 className="card-title">{pdu.productName}</h5>
                                    <p className="card-text"><strong>Size :</strong> {pdu.size}</p>
                                    <p className="card-text"><strong>Quantity :</strong> {pdu.quantity}</p>
                                    <p className="card-text"><strong>Price :</strong> {pdu.price}</p>
                                    <QuantitySpinner
                                        initialQuantity={1}
                                        min={1}
                                        max={pdu.quantity}
                                        onQunatityChange={(newQty) => handleQuantityChange(pdu.productId, newQty)}
                                    />
                                </div>
                                <div className="card-footer d-flex justify-content-between">
                                    <button className="btn btn-success me-2" onClick={() => AddToCart(pdu)} disabled={pdu.quantity === 0}>Add to Cart</button>
                                    <button className="btn btn-primary" onClick={() => BuyNow(pdu.productId)}>Buy Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
}
export default Card;