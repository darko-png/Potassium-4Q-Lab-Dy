const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let username = PARAMS.get("username");
    document.getElementById("greetings").innerText = `Hello, ${username}`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText = `You paid Php ${money} `;

    let blueberry = PARAMS.get("blueberry")

    let strawberry = PARAMS.get("strawberry")

    let change = money - (blueberry*60 + strawberry*60)

    let result = (change);
    if (result >= 0) {
        result = "Goodbye and thank you for shopping."
    } else {
        result = "Please pay!"
    }

    document.getElementById("result").innerText = `${result}`
}