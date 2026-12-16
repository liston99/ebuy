import type { Product } from "../types/Product";
import { CART_KEY } from "../constants";


export function saveCart(cart:Product[]){
    localStorage.setItem(CART_KEY, JSON.stringify(cart))

}

export function getCart():Product[]{
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return cart
}

export function clearCart(){
    localStorage.removeItem(CART_KEY);
}

export function addItemToCart(product: Product){
    const cart = getCart();
    const itemExist = cart.find((item) => item.id === product.id);

    if (!itemExist) {
      cart.push(product);
    } else {
      itemExist.quantity += product.quantity;
    }

    saveCart(cart);

    return cart
}