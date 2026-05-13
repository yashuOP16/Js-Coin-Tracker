const api =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const tableBody = document.getElementById("tableBody");

const searchInput = document.getElementById("search");

const searchBtn = document.getElementById("searchBtn");

const sortMkt = document.getElementById("sortMkt");

const sortPer = document.getElementById("sortPer");

let cryptoData = [];

async function fetchData() {

    const response = await fetch(api);

    const data = await response.json();

    cryptoData = data;

    displayData(data);
}

fetchData();

function displayData(data) {

    tableBody.innerHTML = "";

    data.forEach((coin) => {

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>
            <img src="${coin.image}">
        </td>

        <td>${coin.name}</td>

        <td>${coin.symbol}</td>

        <td>$ ${coin.current_price}</td>

        <td>${coin.total_volume}</td>

        <td>${coin.price_change_percentage_24h}</td>

        <td>${coin.market_cap}</td>`;

        tableBody.appendChild(row);

    });
}

searchBtn.addEventListener("click", () => {

    const value = searchInput.value.toLowerCase();

    const filteredData = cryptoData.filter((coin) => {

        return (
            coin.name.toLowerCase().includes(value) ||
            coin.symbol.toLowerCase().includes(value)
        );

    });

    displayData(filteredData);

});

sortMkt.addEventListener("click", () => {

    const sortedData = [...cryptoData].sort((a, b) => {

        return b.market_cap - a.market_cap;

    });

    displayData(sortedData);

});

sortPer.addEventListener("click", () => {

    const sortedData = [...cryptoData].sort((a, b) => {

        return (
            b.price_change_percentage_24h -
            a.price_change_percentage_24h
        );

    });

    displayData(sortedData);

});