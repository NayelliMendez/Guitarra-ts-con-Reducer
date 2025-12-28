
import { useEffect, useReducer } from "react"
import { Guitar } from "./components/Guitar"
import { Header } from "./components/Header"

import { CartReducer, initialState } from "./reducers/cart-reducer"

function App() {

  //todo se debe desestructurar del misno sin importar donde se use y se manda por los componenetes para no crear nuevos carritos
 
  const [state, dispatch] = useReducer(CartReducer, initialState)

  useEffect(() => {

    localStorage.setItem('cart', JSON.stringify(state.cart));

}, [state.cart])



  return (
    <>
      <Header cart={state?.cart} dispatch={dispatch} />


      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            state.data.map((guitarra) => (
              <Guitar key={guitarra.id} guitarra={guitarra} dispatch={dispatch} />
            )

            )
          }


        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>

    </>
  )

}
export default App

