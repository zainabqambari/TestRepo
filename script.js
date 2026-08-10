const name = document.getElementById("name");
const quantity1 = document.getElementById("quantity1");
const price1 = document.getElementById("price1")
const quantity2 = document.getElementById("quantity2");
const price2 = document.getElementById("price2");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const chooseFood2 = document.getElementById("chooseFood2");
const chooseFood1 = document.getElementById("chooseFood1");
const output = document.getElementById("output");
// const discount = document.getElementById("discount");

function calculatebill(event){
    event.preventDefault();

    let foodBill1 = Number(quantity1.value) * Number(price1.value);
    let foodBill2 = Number(quantity2.value) * Number(price2.value);
    let totalBill = foodBill1 + foodBill2;
    let discountBill;
    let finalBill, finalBillAfterDiscount;
if ( totalBill > 50000 ) {
    discuntBill = totalBill * (discount.value)/100;
    finalBillAfterDiscount = totalBill - discountBill;

    else if (totalBill >= 1000 && totalBill <= 5000) {
        discuntBill = (totalBill * 10)/100;
        finalBillAfterDiscount = totalBill - discountBill;
    }
    else (discountBill = totalBill= 0);{
    finalBillAfterDiscount = totalBill - discountBill;
        
    }




}

    output.innerHTML =
    "<br>Customer Name: " +name.value +
    "<br>Food1 Selected: " +chooseFood1.value + 
    "<br>Quantity1: " + quantity1.value +
    "<br>Price1: " + price1.value +  
    "<br>Food2 Selected: " +chooseFood2.value + 
    "<br>Quantity2: " +quantity2.value +
    "<br>Price2: " +price2.value +    
    "<br>Total bill: " +totalBill +
    "<br>DiscountBill: " +discountBill +
    "<br>Final bill after discount: " + finalBillAfterDiscount;
}

submitBtn.addEventListener("click", calculatebill);

function resetValues(){
    output.innerHTML = "";

}
resetBtn.addEventListener("click", resetValues);