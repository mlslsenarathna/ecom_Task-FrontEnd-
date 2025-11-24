import { useCallback, useState } from "react";

function QuantitySpinner({
    initialQuantity=1,
    min=1,
    max=99,
    onQunatityChange
}){
    const[quantity,setQuantity]=useState(initialQuantity);
    const updateQuantity=useCallback((newVal)=>{
        let finalVal=Math.max(min,Math.min(max,newVal));
        setQuantity(finalVal);
        if(onQunatityChange){
            onQunatityChange(finalVal);
        }
    },[min,max,onQunatityChange]);

    const handleIncrement=()=>{
        updateQuantity(quantity+1);
    };
    const handleDecrement=()=>{ 
        updateQuantity(quantity-1);
    };

    const handleInputChange=(event)=>{
        const value=parseInt(event.target.value,10);
        if(!isNaN(value)){
            updateQuantity(value);
        }
    };
    return(
    <div className="input-group" style={{ maxWidth: '160px' }}>
            <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={handleDecrement}
                disabled={quantity <= min}
            >
                -
            </button>
            
        
            <input
                type="text"
                className="form-control text-center"
                value={quantity}
                onChange={handleInputChange}
                aria-label="Quantity"
                />
            
            
            <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={handleIncrement}
                disabled={quantity >= max}
            >
                +
            </button>
        </div>
    );
}

export default QuantitySpinner;

