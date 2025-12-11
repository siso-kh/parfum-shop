function loadLocalStorageData() {
    let storedAchats = localStorage.getItem('achats');
    if (storedAchats) {
        let achats = JSON.parse(storedAchats);
        return achats;
        
    }
    else {
        let achats = [];
        return achats;
    }
}

let achats = loadLocalStorageData();

let products = [
    {
        name: "Invictus",
        price: 79.99}
    ,
    {
        name: "Nuit Extrait",
        price: 89.99}
    ,
    {
        name: "Aube",
        price: 69.99}
    ,
    {
        name: "Rose Éternelle",
        price: 74.99}
    ,
    {
        name: "Imagination",
        price: 64.99}
];

function sendLocalStorageData() {
    localStorage.setItem('achats', JSON.stringify(achats));
}


function totalPrice() {
    let total = 0;
    for (let i = 0; i < achats.length; i++) {
        total += achats[i].price;
    }
    return total;
}



let buttons = document.querySelectorAll('.acheter');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        let productId = parseInt(button.id) - 1;
        achats.push(products[productId]);
        console.log(achats);
        alert(products[productId].name + " a été ajouté au panier !");
        let item = document.createElement('div');
        sendLocalStorageData();
    });
});


if (window.location.pathname.endsWith('achat.html')) {
    loadLocalStorageData();
    let orderSummary = document.querySelector('.order-summary');
    achats.forEach(achat => {
        let item = document.createElement('div');
        item.classList.add('order-item');
        item.innerHTML = `  <span>${achat.name} (50ml)</span>
                            <span>${achat.price} €</span>`;
        orderSummary.appendChild(item);
    });
    let total = document.querySelector('.total');
    total.innerHTML = `<span>**Total à Payer :**</span>
                        <span>${totalPrice()} €</span>`;
    let confirmButton = document.querySelector('.confirm-button');
    confirmButton.innerHTML += ` ${totalPrice()} €`;
    confirmButton.addEventListener('click', () => {
        alert('Merci pour votre commande !');
        achats = [];
        sendLocalStorageData();
        window.location.href = 'produit.html';
    });
}
