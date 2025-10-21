import { useState } from "react";

function Counter({ initialValue = 0 }) {
  // Створюємо стан count з початковим значенням з props
  const [count, setCount] = useState(initialValue);

  // Функції для збільшення та зменшення
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px", marginTop: "10px" }}>
      <h2>Лічильник: {count}</h2>
      <button onClick={increment} style={{ marginRight: "5px" }}>Збільшити</button>
      <button onClick={decrement}>Зменшити</button>
    </div>
  );
}

export default Counter;