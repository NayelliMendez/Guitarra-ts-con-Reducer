export type Guitarra = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

{ /** forma de hacerlo con interface
    export interface CartItem extends Guitarra {
    quantity: number
} */}

export type CartItem = Guitarra & {
    quantity: number
   
}

//cuando solo se va a usar un atributo se puede poner: Guitarra['id']

//para seleccionar cierto atributos si no necesitas todos

export type Guitarra2 = Pick<Guitarra, 'id' | 'name' >

//para quitar atributos que no necesitas

export type CartItem3 = Omit<Guitarra, 'id' | 'name'>