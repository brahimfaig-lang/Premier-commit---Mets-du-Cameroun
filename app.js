// État de l'application
let currentPage = 'home';
let selectedRegion = null;
let cart = [];
let user = null;
let formData = {
    username: '',
    email: '',
    password: '',
    cardNumber: '',
    cardName: ''
};

// Fonctions utilitaires
function addToCart(plat, region) {
    cart.push({...plat, region: region.name });
    render();
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + item.prix, 0);
}

function handleRegister() {
    if (formData.username && formData.email && formData.password) {
        user = {
            username: formData.username,
            email: formData.email,
            id: 'USER' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            password: formData.password
        };
        currentPage = 'account';
        render();
    } else {
        alert('Veuillez remplir tous les champs');
    }
}

function handlePayment() {
    if (formData.cardNumber && formData.cardName) {
        currentPage = 'confirmation';
        render();
    } else {
        alert('Veuillez remplir les informations de paiement');
    }
}

// Fonctions de navigation
function goToPage(page) {
    currentPage = page;
    render();
}

function goToCart() {
    currentPage = 'cart';
    render();
}

function viewRegion(regionId) {
    selectedRegion = regions.find(r => r.id === regionId);
    currentPage = 'detail';
    render();
}

function addToCartHandler(plat, region) {
    addToCart(plat, region);
    alert('${plat.nom} ajouté au panier!');
}

function updateFormData(field, value) {
    formData[field] = value;
}

function confirmAndGoHome() {
    cart = [];
    currentPage = 'home';
    render();
}

// Fonction de rendu principal
function render() {
    const app = document.getElementById('app');
    let html = '';

    switch (currentPage) {
        case 'home':
            html = HomePage();
            break;
        case 'detail':
            html = DetailPage();
            break;
        case 'cart':
            html = CartPage();
            break;
        case 'register':
            html = RegisterPage();
            break;
        case 'account':
            html = AccountPage();
            break;
        case 'payment':
            html = PaymentPage();
            break;
        case 'confirmation':
            html = ConfirmationPage();
            break;
    }

    app.innerHTML = html;
    window.scrollTo(0, 0);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    render();
});