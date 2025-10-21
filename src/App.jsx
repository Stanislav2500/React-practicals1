import Counter from "./Counter";

function App() {
  return (
    <div>
      <h1>Мій перший React-застосунок з лічильником</h1>
      <Counter initialValue={5} /> {/* початкове значення 5 */}
      <Counter initialValue={0} /> {/* можна створити ще один лічильник */}
    </div>
  );
}

export default App;