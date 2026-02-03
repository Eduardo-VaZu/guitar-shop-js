import Guitar from './components/Guitar.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { useCart } from './hooks/useCart.js'

function App() {

  const { data, cart, addToCart, incremtAuxiliar, reduceQuantity, removeFromCart, removeAllCart, isEmpty, totalPrice } = useCart()

  return (
    <>
      <Header
        cart={cart}
        addToCart={addToCart}
        incremtAuxiliar={incremtAuxiliar}
        reduceQuantity={reduceQuantity}
        removeFromCart={removeFromCart}
        removeAllCart={removeAllCart}
        isEmpty={isEmpty}
        totalPrice={totalPrice}
      />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} incremtAuxiliar={incremtAuxiliar} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
