async function getProducts() {
  try {
    const res = await fetch('http://localhost:3000/products')
    const data = await res.json()

    const table = document.getElementById('table-body')

    table.innerHTML = data.map(item => `
      <tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.stock}</td>
      </tr>
    `).join('')

  } catch (error) {
    console.log('Error:', error)
  }
}

getProducts()