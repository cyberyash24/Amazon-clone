

export function formatCurrency(price){
    let formatPrice = (Math.round(price)/100).toFixed(2);
    return formatPrice

}