import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

export default function CartItem({ onContinueShopping }) {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  function calculateTotalCost(item) {
    return parseFloat(item.cost.substring(1)) * item.quantity;
  }

  function calculateTotalAmount() {
    return cart.reduce((sum, item) => sum + calculateTotalCost(item), 0);
  }

  function handleIncrement(item) {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  }

  function handleDecrement(item) {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      handleRemove(item);
    }
  }

  function handleRemove(item) {
    dispatch(removeItem(item.name));
  }

  function handleCheckoutShopping() {
    alert('Checkout is coming soon!');
  }

  return (
    <main className="cart-container">
      <h1>Shopping cart</h1>
      <div className="summary" aria-live="polite">
        <span>Total plants: {totalQuantity}</span>
        <strong>Total: ${calculateTotalAmount().toFixed(2)}</strong>
      </div>
      {cart.length === 0 && <p className="empty">Your cart is empty. Pick a plant to get started.</p>}
      {cart.map(item => (
        <article key={item.name} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>{item.cost} each</p>
            <button className="delete" onClick={() => handleRemove(item)}>Delete</button>
          </div>
          <div className="quantity">
            <button aria-label={'Decrease ' + item.name} onClick={() => handleDecrement(item)}>−</button>
            <span>{item.quantity}</span>
            <button aria-label={'Increase ' + item.name} onClick={() => handleIncrement(item)}>+</button>
          </div>
          <strong>${calculateTotalCost(item).toFixed(2)}</strong>
        </article>
      ))}
      <div className="actions">
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button onClick={handleCheckoutShopping}>Checkout</button>
      </div>
    </main>
  );
}
