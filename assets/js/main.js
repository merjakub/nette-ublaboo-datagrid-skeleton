// Styly
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'ublaboo-datagrid/assets/datagrid.css';

// Scripty
import $ from 'jquery'; // Pokus
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import naja from 'naja';
import netteForms from 'nette-forms';

// Zpřístupni jQuery globálně
window.$ = $;
window.jQuery = $;

// Init Nette & Naja
window.Nette = netteForms;
window.naja = naja;

naja.formsHandler.netteForms = netteForms;

// Inicializace Naja po načtení stránky
document.addEventListener('DOMContentLoaded', naja.initialize.bind(naja));