import React, { useContext, useState } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

export const CartItems = () => {
  const { all_products, cartItems, removeFromCart } = useContext(ShopContext);

  const [promoCode, setPromoCode] = useState('');
  const [message, setMessage] = useState('');
  const [isApplied, setIsApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [orderMessage, setOrderMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const validPromoCodes = ['619', '678']; // Add more valid codes if needed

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
    // Apply discount if promo code is applied
    if (isApplied && discountPercent > 0) {
      totalAmount = totalAmount - (totalAmount * (discountPercent / 100));
    }
    return totalAmount.toFixed(2);
  };

  const handleApplyPromo = () => {
    if (validPromoCodes.includes(promoCode.trim())) {
      setMessage('✅ Promo code applied successfully!');
      setIsApplied(true);
      setDiscountPercent(10); // 10% discount
    } else {
      setMessage('❌ Invalid promo code');
      setIsApplied(false);
      setDiscountPercent(0);
    }
    setPromoCode('');
  };

  const handleCheckout = () => {
    const hasItemsInCart = Object.values(cartItems).some(quantity => quantity > 0);

    if (hasItemsInCart) {
      setOrderMessage('✅ Order successfully submitted!');
      setIsSuccess(true);
    } else {
      setOrderMessage('❌ Please add at least one item to cart');
      setIsSuccess(false);
    }

    setTimeout(() => {
      setOrderMessage('');
    }, 5000);
  };

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      <div>
        {all_products.map((e) => {
          if (cartItems[e.id] > 0) {
            return (
              <div className="cartitems-format cartitems-format-main" key={e.id}>
                <img src={e.image} alt="" className='carticon-product-icon' />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='cartitems-quantity'>{cartItems[e.id]}</button>
                <p>${(e.new_price * cartItems[e.id]).toFixed(2)}</p>
                <img className='cartitems-remove-icon' src={remove_icon} alt="" onClick={() => removeFromCart(e.id)} />
              </div>
            );
          }
          return null;
        })}

        <div className="cartitems-down">
          <div className="cartitems-total">
            <h1>Cart Totals</h1>
            <div>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <p>Shipping Fee</p>
                <p>Free</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <h3>Total</h3>
                <h3>${getTotalCartAmount()}</h3>
              </div>
              {isApplied && (
                <p style={{ color: 'green' }}>✅ 10% discount applied</p>
              )}
            </div>
            <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
            {orderMessage && (
              <p style={{ color: isSuccess ? 'green' : 'red', marginTop: '10px' }}>
                {orderMessage}
              </p>
            )}
          </div>

          <div className="cartitems-promocode">
            <p>If you have a promo code, Enter it here</p>
            <div className="cartitems-promobox">
              <input
                type="text"
                placeholder="promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button onClick={handleApplyPromo}>Submit</button>
            </div>
            {message && (
              <p style={{ color: isApplied ? 'green' : 'red', marginTop: '10px' }}>
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
};

export default CartItems;
