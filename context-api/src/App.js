import Item from './components/item';
import './App.css';
import Cart from './components/cart';
function App() {
  return (
    <div className="App">
   <Item name ="MacBook" price="$1000"/>
   <Item name ="Iphone" price="$800"/>
   <Item name ="Ipad" price="$600"/>
    <Cart/>
    </div>
  );
}

export default App;
