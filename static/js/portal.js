// Dropdowns
let dropdowns = document.querySelectorAll('.dropdown-toggle')


const activeUrl = window.location.href

// Setando classe "active" para o link correspondente ao path atual
let dropdownItens = document.querySelectorAll('.dropdown-item')
dropdownItens.forEach((di) => {
  if (di.href == activeUrl) {
    di.classList.add('active')
  }
})

// Habilitando tooltips

var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl)
})

