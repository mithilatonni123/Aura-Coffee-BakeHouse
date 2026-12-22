import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export type CartItem={key:string;productId:number;quantity:number;size:string;milk:string;shots:number;unitPrice:number};
type Shop={cart:CartItem[];favorites:number[];dark:boolean;add:(item:CartItem)=>void;remove:(key:string)=>void;setQuantity:(key:string,quantity:number)=>void;toggleFavorite:(id:number)=>void;toggleTheme:()=>void;clear:()=>void};
export const useShop=create<Shop>()(persist((set)=>({cart:[],favorites:[],dark:false,add:(item)=>set(s=>{const old=s.cart.find(x=>x.key===item.key);return {cart:old?s.cart.map(x=>x.key===item.key?{...x,quantity:x.quantity+item.quantity}:x):[...s.cart,item]}}),remove:(key)=>set(s=>({cart:s.cart.filter(x=>x.key!==key)})),setQuantity:(key,quantity)=>set(s=>({cart:s.cart.map(x=>x.key===key?{...x,quantity:Math.max(1,quantity)}:x)})),toggleFavorite:(id)=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]})),toggleTheme:()=>set(s=>({dark:!s.dark})),clear:()=>set({cart:[]})}),{name:'aura-shop-v1'}));
export const cartTotal=(cart:CartItem[])=>cart.reduce((sum,item)=>sum+item.unitPrice*item.quantity,0);
