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
        <td>
            <button class="btn-plus" onclick="increaseStock(${item.id})">+1</button>
            <button class="btn-minus" onclick="decreaseStock(${item.id})">-1</button>
            <button class="btn-edit" onclick='openEditModal(${item.id}, ${JSON.stringify(item.name)}, ${item.stock})'>
            Edit
            </button>
        </td>
        <td><button class="btn-delete" onclick="deleteProduct(${item.id})">Delete</button></td>
      </tr>
    `).join('')

  } catch (err) {
    console.log('GET ERROR:', err)
  }
}

async function addProduct() {
  const name = document.getElementById('name').value
  const stock = document.getElementById('stock').value

  try {
    await fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        stock
      })
    })

    getProducts()

  } catch (err) {
    console.log('POST ERROR:', err)
  }
}

async function increaseStock(id) {
  try {
    await fetch(`http://localhost:3000/products/${id}/increase`, {
      method: 'PUT'
    })

    getProducts()

  } catch (err) {
    console.log('UPDATE ERROR:', err)
  }
}

async function decreaseStock(id) {
  try {
    await fetch(`http://localhost:3000/products/${id}/decrease`, {
      method: 'PUT'
    })

    getProducts()

  } catch (err) {
    console.log('ERROR decrease:', err)
  }
}

async function deleteProduct(id) {
  await fetch(`http://localhost:3000/products/${id}`, {
    method: 'DELETE'
  })

  getProducts()
}

function openEditModal(id, name, stock) {
  document.getElementById('edit-id').value = id
  document.getElementById('edit-name').value = name
  document.getElementById('edit-stock').value = stock

  document.getElementById('edit-modal').classList.remove('hidden')
}

function closeEditModal() {
  document.getElementById('edit-modal').classList.add('hidden')
}

async function saveEditProduct() {
  const id = document.getElementById('edit-id').value
  const name = document.getElementById('edit-name').value
  const stock = document.getElementById('edit-stock').value

  if (!name || stock === '') {
    alert('Nama dan stock wajib diisi')
    return
  }

  try {
    await fetch(`http://localhost:3000/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        stock: Number(stock)
      })
    })

    closeEditModal()
    getProducts()

  } catch (err) {
    console.log('EDIT ERROR:', err)
  }
}

getProducts()