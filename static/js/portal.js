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

