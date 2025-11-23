import axios from "axios";
import { useState, useEffect } from "react";


function Card() {
    const AddToCart = (productId,qty) => {

        const newQuantityValue = 1;
    };




    const BuyNow = (productId) => {

        const newQuantityValue = 1;
        const url = `http://localhost:8888/product/setQuantity/${newQuantityValue}?id=${productId}`;
        alert("Thank you for purchasing the product!");
        axios.post(url, {})
            .then(res => {
                console.log("Quantity updated successfully:", res.data);
                fetchProducts();
            })
            .catch(err => console.error("Error during purchase:", err));
    };
    const [product, setProduct] = useState([]);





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
                <div className="row">
                    {product.map((pdu) => (
                        <div className="col-md-4 mb-4" key={pdu.productId}>
                            <div className="card h-100">
                                <div className="card-body">
                                    <h5 className="card-title">{pdu.productName}</h5>
                                    <p className="card-text"><strong>Product ID :</strong> {pdu.productId}</p>
                                    <p className="card-text"><strong>Size :</strong> {pdu.size}</p>
                                    <p className="card-text"><strong>Quantity :</strong> {pdu.quantity}</p>
                                    <p className="card-text"><strong>Price :</strong> {pdu.price}</p>
                                    
                                    <button className="btn btn-success me-2" onClick={() => AddToCart(pdu.productId)}>Add to Cart</button>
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