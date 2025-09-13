import "./App.css";
import Items from "./components/Items";
import Navbar from "./components/Navbar";
import ItemCustomContext from "./itemContext";
function App() {
  return (
    <ItemCustomContext>
      <div className="App">
        <h2>Shopping Cart</h2>
        <Navbar />
        <Items />
      </div>
    </ItemCustomContext>
  );
}
export default App;
