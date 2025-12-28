import { CartActions } from '../reducers/cart-reducer'
import type {Guitarra} from '../types/index'
import {Dispatch} from 'react'

type GuitarProps = {
    guitarra: Guitarra
    dispatch: Dispatch< CartActions>
}


export const Guitar = ({guitarra, dispatch}: GuitarProps) => {
   
 const {name, price, image} = guitarra;

 

  //siempre que se le pasen parametros a la funciones se debe representar () => funcion(id)
  return (
    <>
     <div className="col-md-6 col-lg-4 my-4 row align-items-center">
                <div className="col-4">
                    <img className="img-fluid" src={`./img/${image}.jpg`} alt="imagen guitarra" />
                </div>
                <div className="col-8">
                    <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sit quae labore odit magnam in autem nesciunt, amet deserunt</p>
                    <p className="fw-black text-primary fs-3"> ${price}</p>
                    <button 
                        type="button"
                        className="btn btn-dark w-100"
                        onClick={() => dispatch({type: 'add-To-Cart', payload: {items: guitarra }}) }
                        //otra forma sera  onClick={() => setCart( prevCart => [...prevCart, guitarra])} y no tendrias que pasar el cart
                        //por que el state ya sabe 
                    >Agregar al Carrito</button>
                </div>
            </div>

    </>
  )
}
