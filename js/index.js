;(function () {
  const burgerBtn = document.getElementById('burgerBtn')
  const mainNav = document.getElementById('mainNav')

  if (!burgerBtn || !mainNav) return

  burgerBtn.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('is-open')
    burgerBtn.classList.toggle('is-open', isOpen)
    burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
  })

  mainNav.addEventListener('click', function (e) {
    if (
      e.target.closest('.header__nav-link') &&
      mainNav.classList.contains('is-open')
    ) {
      mainNav.classList.remove('is-open')
      burgerBtn.classList.remove('is-open')
      burgerBtn.setAttribute('aria-expanded', 'false')
    }
  })
})()

const smoothLinks = document.querySelectorAll('a[href^="#"]')
for (let smoothLink of smoothLinks) {
  smoothLink.addEventListener('click', function (e) {
    e.preventDefault()
    const id = smoothLink.getAttribute('href')

    document.querySelector(id).scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  })
}

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.product-card')
  const toast = document.getElementById('productsToast')

  const cartCountEl = document.querySelector('.header__cart-count')
  const favCountEl = document.querySelector('.header__fav-count')

  let favCount = favCountEl ? Number(favCountEl.textContent) || 0 : 0

  function showToast(message) {
    if (!toast) return
    toast.textContent = message
    toast.classList.add('is-visible')
    setTimeout(() => toast.classList.remove('is-visible'), 2000)
  }

  cards.forEach((card) => {
    const cartBtn = card.querySelector('.product-card__cart')
    const favBtn = card.querySelector('.product-card__fav')
    const name = card.dataset.name || 'Product'
    const price = card.dataset.price || ''

    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        if (cartCountEl) {
          const current = Number(cartCountEl.textContent) || 0
          cartCountEl.textContent = current + 1
        }
        showToast(`${name} toegevoegd aan je winkelwagen`)
        console.log('Add to cart:', {
          name,
          price,
        })
      })
    }

    if (favBtn) {
      favBtn.addEventListener('click', () => {
        const isActive = favBtn.classList.toggle('is-active')
        favBtn.setAttribute('aria-pressed', isActive ? 'true' : 'false')

        if (favCountEl) {
          favCount += isActive ? 1 : -1
          if (favCount < 0) favCount = 0
          favCountEl.textContent = favCount
        }
      })
    }
  })
})

document.addEventListener('DOMContentLoaded', () => {
  let favs = JSON.parse(localStorage.getItem('favorites') || '[]')
  let cart = JSON.parse(localStorage.getItem('cart') || '[]')

  const favSection = document.querySelector('.favorites-grid')
  const favEmpty = document.querySelector('.favorites-empty')

  const cartSection = document.querySelector('.cart-grid')
  const cartEmpty = document.querySelector('.cart-empty')
  const cartSummary = document.querySelector('.cart-summary')
  const cartTotalEl = document.getElementById('cartTotal')

  const cartCountEl = document.querySelector('.header__cart-count')
  const favCountEl = document.querySelector('.header__fav-count')

  if (cartCountEl) cartCountEl.textContent = cart.length
  if (favCountEl) favCountEl.textContent = favs.length

  function renderFavorites() {
    if (!favSection || !favEmpty) return

    favSection.innerHTML = ''

    if (favs.length === 0) {
      favEmpty.style.display = 'block'
      return
    }

    favEmpty.style.display = 'none'

    favs.forEach((item, i) => {
      favSection.innerHTML += `
        <div class="favorite-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="item-title">${item.name}</div>
            <div class="item-price">€ ${item.price}</div>
            <button class="item-remove" data-i="${i}" data-type="fav">Verwijderen</button>
        </div>`
    })
  }

  function renderCart() {
    if (!cartSection || !cartEmpty || !cartTotalEl) return

    cartSection.innerHTML = ''
    let total = 0

    if (cart.length === 0) {
      if (cartSummary) cartSummary.style.display = 'none'
      cartEmpty.style.display = 'block'
      cartTotalEl.textContent = 0
      return
    }

    cartEmpty.style.display = 'none'
    if (cartSummary) cartSummary.style.display = 'flex'

    cart.forEach((item, i) => {
      total += Number(item.price)

      cartSection.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="item-title">${item.name}</div>
            <div class="item-price">€ ${item.price}</div>
            <button class="item-remove" data-i="${i}" data-type="cart">Verwijderen</button>
        </div>`
    })

    cartTotalEl.textContent = total.toFixed(2)
  }

  document.body.addEventListener('click', (e) => {
    if (!e.target.classList.contains('item-remove')) return

    const i = e.target.dataset.i
    const type = e.target.dataset.type

    if (type === 'fav') {
      favs.splice(i, 1)
      localStorage.setItem('favorites', JSON.stringify(favs))
      renderFavorites()
    }

    if (type === 'cart') {
      cart.splice(i, 1)
      localStorage.setItem('cart', JSON.stringify(cart))
      renderCart()
    }

    if (cartCountEl) cartCountEl.textContent = cart.length
    if (favCountEl) favCountEl.textContent = favs.length
  })

  document.querySelectorAll('.product-card__fav').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card')
      const product = {
        name: card.dataset.name,
        price: card.dataset.price,
        img: card.querySelector('img').src,
      }

      if (!favs.find((p) => p.name === product.name)) {
        favs.push(product)
        localStorage.setItem('favorites', JSON.stringify(favs))
        renderFavorites()
      }

      if (favCountEl) favCountEl.textContent = favs.length
    })
  })

  document.querySelectorAll('.product-card__cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card')
      const product = {
        name: card.dataset.name,
        price: card.dataset.price,
        img: card.querySelector('img').src,
      }

      cart.push(product)
      localStorage.setItem('cart', JSON.stringify(cart))
      renderCart()

      if (cartCountEl) cartCountEl.textContent = cart.length
    })
  })

  renderFavorites()
  renderCart()
})
