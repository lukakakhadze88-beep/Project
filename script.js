
const display = document.getElementById('container')

async function getData(api) {
  const data = await fetch(api);
  const res = await data.json();
  return res
}

function addProd(prod){
  let cart = JSON.parse(localStorage.getItem('cart')) || []

  cart.push(prod)

  localStorage.setItem('cart', JSON.stringify(cart))

  alert('Added!')
}

async function main(){
  const allProds = await getData('https://fakestoreapi.com/products');
  console.log(allProds)
  
  allProds.forEach(el => {
    
    const card = document.createElement('div')

    card.innerHTML = `
      <h3>${el.title}</h3>
      <img src="${el.image}" width="100">
      <p>Price: $${el.price}</p>
      <button class="btn2">Click to buy</button>
    `;

    const btn2 = card.querySelector('.btn2');
    btn2.addEventListener('click', () => addProd(el))

    display.appendChild(card)

  });
}

main()