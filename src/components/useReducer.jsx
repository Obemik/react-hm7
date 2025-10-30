import React, { useReducer, useEffect } from 'react';

const calcTotal = (cart) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.1; 
  const tax = (subtotal - discount) * 0.2; 
  const shipping = subtotal > 500 ? 0 : 50; 
  const total = subtotal - discount + tax + shipping;
  
  return {
    subtotal: subtotal.toFixed(2),
    discount: discount.toFixed(2),
    tax: tax.toFixed(2),
    shipping: shipping.toFixed(2),
    total: total.toFixed(2)
  };
};

const initCart = () => {
  const saved = localStorage.getItem('cart');
  return saved ? JSON.parse(saved) : [];
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingIndex = state.findIndex(item => item.id === action.payload.id);
      if (existingIndex >= 0) {
        const newState = [...state];
        newState[existingIndex].quantity += 1;
        return newState;
      }
      return [...state, { ...action.payload, quantity: 1 }];
    
    case 'INCREASE':
      return state.map(item =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    
    case 'DECREASE':
      return state.map(item =>
        item.id === action.payload && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.payload);
    
    case 'CLEAR_CART':
      return [];
    
    default:
      return state;
  }
};

const UseReducerCart = () => {
  const [cart, dispatch] = useReducer(cartReducer, [], initCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const products = [
    { id: 1, name: 'Ноутбук', price: 15000 },
    { id: 2, name: 'Миша', price: 500 },
    { id: 3, name: 'Клавіатура', price: 1200 },
    { id: 4, name: 'Монітор', price: 8000 },
  ];

  const totals = calcTotal(cart);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Магазин (useReducer + localStorage)</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <h3>Товари:</h3>
        {products.map(product => (
          <div key={product.id} style={{ 
            padding: '10px', 
            border: '1px solid #ddd', 
            marginBottom: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>{product.name} - {product.price} грн</span>
            <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>
              Додати в кошик
            </button>
          </div>
        ))}
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Кошик:</h3>
          {cart.length > 0 && (
            <button 
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              style={{ 
                backgroundColor: '#dc3545', 
                color: 'white', 
                border: 'none',
                padding: '8px 16px',
                cursor: 'pointer',
                borderRadius: '4px'
              }}
            >
              Очистити кошик
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <p>Кошик порожній</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={{ 
                padding: '10px', 
                border: '1px solid #ddd', 
                marginBottom: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{item.name} - {item.price} грн</span>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button 
                    onClick={() => dispatch({ type: 'DECREASE', payload: item.id })}
                    disabled={item.quantity === 1}
                    style={{
                      cursor: item.quantity === 1 ? 'not-allowed' : 'pointer',
                      opacity: item.quantity === 1 ? 0.5 : 1
                    }}
                  >
                    –
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch({ type: 'INCREASE', payload: item.id })}>
                    +
                  </button>
                  <button 
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                    style={{ marginLeft: '10px', color: 'red' }}
                  >
                    Видалити
                  </button>
                </div>
              </div>
            ))}

            <div style={{ 
              marginTop: '20px', 
              padding: '15px', 
              backgroundColor: '#f8f9fa',
              borderRadius: '4px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Підсумок:</span>
                <span>{totals.subtotal} грн</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'green' }}>
                <span>Знижка (10%):</span>
                <span>-{totals.discount} грн</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Податок (20%):</span>
                <span>+{totals.tax} грн</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span>Доставка:</span>
                <span>{totals.shipping === '0.00' ? 'Безкоштовно' : `${totals.shipping} грн`}</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontWeight: 'bold',
                fontSize: '18px',
                paddingTop: '12px',
                borderTop: '2px solid #dee2e6'
              }}>
                <span>Всього до сплати:</span>
                <span>{totals.total} грн</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UseReducerCart;