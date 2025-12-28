import { db } from "../data/db";
import { CartItem, Guitarra } from "../types";

export type CartActions =
    { type: 'add-To-Cart', payload: { items: Guitarra } } |
    { type: 'remove-From-Cart', payload: { id: Guitarra['id'] } } |
    { type: 'increase-Quantity', payload: { id: Guitarra['id'] } } |
    { type: 'decrement-Quantity', payload: { id: Guitarra['id'] } } |
    { type: 'vaciar-Carrito' }

export type CartState = {
    data: Guitarra[]
    cart: CartItem[]
}


const valueInitial = () : CartItem[] => {
    const localStorageCart = localStorage.getItem('cart');
    //.parse para combertirlo en arreglo ya que antes lo convertimos en stringfy
     return localStorageCart? JSON.parse(localStorageCart) : []
   
}

export const initialState: CartState = {
    data: db,
    cart: valueInitial()
}

export const CartReducer = (
    state: CartState = initialState,
    action: CartActions
) => {

    if (action.type === 'add-To-Cart') {
        const itemExists = state.cart.find(guitarra => guitarra.id === action.payload.items.id)
        let updateCart: CartItem[] = []
        if (itemExists) {//existe en el carrito
            updateCart = state.cart.map(item => {
                if (item.id === action.payload.items.id) {
                    if (item.quantity < 4)
                        return {
                            ...item,
                            quantity: item.quantity++
                        }
                    else
                        return item
                }
                return item
            }
            )

        }
        else {
            const newItem: CartItem = { ...action.payload.items, quantity: 1 }
            updateCart = [...state.cart, newItem]
        }
        return {
            ...state,
            cart: updateCart
        }
    }



    if (action.type === 'remove-From-Cart') {

          const remove = state.cart.filter(guitarra => guitarra.id !== action.payload.id)
        console.log(remove)

        return {
            ...state,
            cart: remove
        }
    }
    if (action.type === 'increase-Quantity') {


        const updatedCart = state.cart.map((guitarra => {
            if (guitarra.id === action.payload.id) {
                if(guitarra.quantity < 5){
                return {
                    ...guitarra,
                    quantity: guitarra.quantity + 1
                }
            }
            else return guitarra
            }
            return guitarra
        }))

        return {
            ...state,
            cart: updatedCart
        }
    }

    if (action.type === 'decrement-Quantity') {

        const deleCart = state.cart.map(guitarra => {
            if (guitarra.id === action.payload.id && guitarra.quantity > 1) {
                return {
                    ...guitarra,
                    quantity: guitarra.quantity - 1
                }
            }
            return guitarra
        })
       

        return {
            ...state,
            cart: deleCart
        }
    }
    if (action.type === 'vaciar-Carrito') {

        return {
            ...state,
            cart: []
        }
    }
    return state
}