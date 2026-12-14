export const cart = [];
export function addToCart(productId){
  let matchingcatItem;
    cart.forEach((catItem) =>{
      if(productId === catItem.productId){
        matchingcatItem = catItem;
      }
    })

    if(matchingcatItem){
      matchingcatItem.quantity += 1
    }else{
    cart.push({
      productId: productId,
      quantity: 1
    })
  }
}