//define the function
function calculateTip(){
    //declare 
    const billAmount = parseFloat(document.getElementById("bill").value);
    const serviceQuality = parseFloat(document.getElementById("service").value);
    const numberOfPeople = parseFloat(document.getElementById("people").value);

    //validation

    if (billAmount <= 0){
        alert("please enter valid number");
        return;
    }

    if (numberOfPeople < 1){
        alert("Please enter at least 1 Person");
        return;
    }

    //Calculate the values 
    const tipAmount = billAmount * serviceQuality;
    const totalAmount = billAmount + tipAmount;
    const perPerson = totalAmount / numberOfPeople;
    const tipPerPerson = tipAmount / numberOfPeople;
    //display result
    document.getElementById("tipAmount").textContent = `$${tipAmount.toFixed(2)}`;
    document.getElementById("totalAmount").textContent = `$${totalAmount.toFixed(2)}`;
    document.getElementById("perPerson").textContent = `$${perPerson.toFixed(2)}`;
    document.getElementById("tipPerPerson").textContent = `$${tipPerPerson.toFixed(2)}`;
}

//Add Event Listener to the button

document.getElementById('calculate_btn').addEventListener("click",calculateTip);

//using query all selector
const allEls = document.querySelectorAll("input,select").forEach((element)=>{
    element.addEventListener('input' , calculateTip);
});