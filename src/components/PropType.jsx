import React from 'react';
import PropTypes from 'prop-types';

const UserCard = ({ user }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#f8f9fa'
    }}>
      <h3>{user.name}</h3>
      <p>Вік: {user.age} років</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

UserCard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    email: PropTypes.string.isRequired
  }).isRequired
};

const TodoList = ({ todos }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#e7f3ff'
    }}>
      <h3>Список завдань:</h3>
      {todos.length === 0 ? (
        <p>Немає завдань</p>
      ) : (
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

TodoList.propTypes = {
  todos: PropTypes.arrayOf(PropTypes.string).isRequired
};

const ListOrSingle = ({ data }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#fff3cd'
    }}>
      <h3>Дані:</h3>
      {Array.isArray(data) ? (
        <ul>
          {data.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{data.value}</p>
      )}
    </div>
  );
};

ListOrSingle.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.shape({
      value: PropTypes.string.isRequired
    })
  ]).isRequired
};

const AtLeastOne = ({ items }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#d4edda'
    }}>
      <h3>Елементи:</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

AtLeastOne.propTypes = {
  items: function(props, propName, componentName) {
    const prop = props[propName];
    
    if (!Array.isArray(prop)) {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. Expected an array.`
      );
    }
    
    if (prop.length === 0) {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. Array cannot be empty.`
      );
    }
    
    return null;
  }
};

const Product = ({ product }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#f8d7da'
    }}>
      <h3>{product.title}</h3>
      <p>Ціна: {product.price} грн</p>
    </div>
  );
};

const priceValidator = function(props, propName, componentName) {
  const product = props.product;
  
  if (!product) {
    return new Error(
      `Invalid prop \`product\` supplied to \`${componentName}\`. Expected an object.`
    );
  }
  
  const price = product.price;
  
  if (typeof price !== 'number') {
    return new Error(
      `Invalid prop \`product.price\` supplied to \`${componentName}\`. Expected a number, got ${typeof price}.`
    );
  }
  
  if (price <= 0) {
    return new Error(
      `Invalid prop \`product.price\` supplied to \`${componentName}\`. Price must be greater than 0, got ${price}.`
    );
  }
  
  return null;
};

Product.propTypes = {
  product: function(props, propName, componentName) {
    const result = priceValidator(props, propName, componentName);
    if (result) return result;
    
    const product = props[propName];
    
    if (typeof product.title !== 'string') {
      return new Error(
        `Invalid prop \`product.title\` supplied to \`${componentName}\`. Expected a string.`
      );
    }
    
    return null;
  }
};

const AdvancedProduct = ({ product }) => {
  return (
    <div style={{ 
      border: '2px solid #007bff', 
      padding: '15px', 
      marginBottom: '15px',
      borderRadius: '8px',
      backgroundColor: '#e7f1ff'
    }}>
      <h3>{product.title}</h3>
      <p>Ціна: {product.price} грн</p>
      <p>Категорія: {product.category}</p>
    </div>
  );
};

AdvancedProduct.propTypes = {
  product: function(props, propName, componentName) {
    const product = props[propName];
    
    if (!product || typeof product !== 'object') {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. Expected an object.`
      );
    }
    
    if (typeof product.title !== 'string' || product.title.trim() === '') {
      return new Error(
        `Invalid prop \`${propName}.title\` supplied to \`${componentName}\`. Expected a non-empty string.`
      );
    }
    
    if (typeof product.price !== 'number' || product.price <= 0) {
      return new Error(
        `Invalid prop \`${propName}.price\` supplied to \`${componentName}\`. Expected a positive number.`
      );
    }
    
    const validCategories = ['food', 'clothes', 'electronics'];
    if (!validCategories.includes(product.category)) {
      return new Error(
        `Invalid prop \`${propName}.category\` supplied to \`${componentName}\`. Expected one of ["food", "clothes", "electronics"], got "${product.category}".`
      );
    }
    
    return null;
  }
};

const PropTypeExamples = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Приклади PropTypes</h1>
      
      <h2>Завдання 1: UserCard</h2>
      <UserCard user={{ name: "Іван Петренко", age: 25, email: "ivan@example.com" }} />
      Перевірка помилки:
      <UserCard user={{ name: "Петро", age: "25", email: "petro@example.com" }} />
     
      
      <h2>Завдання 2: TodoList</h2>
      <TodoList todos={["Купити хліб", "Помити посуд"]} />
      <TodoList todos={[]} />
      Перевірка помилки:
      <TodoList todos={[123, "Помити посуд"]} />
     
      
      <h2>Завдання 3: ListOrSingle</h2>
      <ListOrSingle data={["Елемент 1", "Елемент 2", "Елемент 3"]} />
      <ListOrSingle data={{ value: "Одне значення" }} />
      
      <h2>Завдання 4: AtLeastOne</h2>
      <AtLeastOne items={["item1", "item2"]} />
      Перевірка помилки:
      <AtLeastOne items={[]} />
     
      
      <h2>Завдання 5: Product</h2>
      <Product product={{ title: "Молоко", price: 50 }} />
      Перевірка помилки:
      <Product product={{ title: "Молоко", price: -10 }} />
      <Product product={{ title: "Молоко", price: "50" }} />
     
      
      <h2>Додаткове завдання: AdvancedProduct</h2>
      <AdvancedProduct product={{ title: "Сир", price: 120, category: "food" }} />
      <AdvancedProduct product={{ title: "Сорочка", price: 500, category: "clothes" }} />
      <AdvancedProduct product={{ title: "Телефон", price: 15000, category: "electronics" }} />
      Перевірка помилки:
      <AdvancedProduct product={{ title: "", price: 120, category: "food" }} />
      <AdvancedProduct product={{ title: "Сир", price: -10, category: "food" }} />
      <AdvancedProduct product={{ title: "Сир", price: 120, category: "toys" }} />
     
    </div>
  );
};

export default PropTypeExamples;
export { UserCard, TodoList, ListOrSingle, AtLeastOne, Product, AdvancedProduct };