const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let appleCost = 5;
    let bananaCost = 10;

    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hi there, ${user}!`;

    let apples = PARAMS.get("numberOfApple");
    let bananas = PARAMS.get("numberOfBanana");

    document.getElementById("list").innerText = `You bought ${apples} apple/s and ${bananas} banana/s`;

    let totalCost = (bananas * bananaCost) + (apples * appleCost);
    let result;
    let money = PARAMS.get("money");
    let change = money - totalCost;

    if (money < totalCost){
        result = document.getElementById("result").innerText = `You don't have enough money :<`;
    } else {
        result =  document.getElementById("result").innerText = `Your total is $${totalCost} with a change of $${change}`;
    }




}