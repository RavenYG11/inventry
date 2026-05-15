const express = require('express')
const db = require('./db')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())

// test route
app.get('/', (req, res) => {
  res.send('Backend Inventry Jalan')
})

// GET all products
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }
    res.json(result)
  })
})

//POST all products
app.post('/products', (req, res) => {
  console.log('BODY MASUK:', req.body)

  const { name, stock } = req.body

  db.query(
    'INSERT INTO products (name, stock) VALUES (?, ?)',
    [name, stock],
    (err, result) => {
      if (err) {
        console.log('DB ERROR:', err)
        return res.status(500).json(err)
      }

      res.json({
        message: 'Product added',
        id: result.insertId
      })
    }
  )
})

//Fitur Update Stock
app.put('/products/:id/increase', (req, res) => {
   const id = req.params.id

  // 1. ambil data dulu
  db.query('SELECT stock FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err)

    if (result.length === 0) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const currentStock = result[0].stock
    const newStock = currentStock + 1

    console.log('currentStock:', currentStock)
    console.log('newStock:', newStock)

    // 2. update stock
    db.query(
      'UPDATE products SET stock = ? WHERE id = ?',
      [newStock, id],
      (err2) => {
        if (err2) return res.status(500).json(err2)

        res.json({
          message: 'Stock updated',
          oldStock: currentStock,
          newStock: newStock
        })
      }
    )
  })
})

//Fitur Delete product
app.delete('/products/:id', (req, res) => {
  const id = req.params.id

  db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err)

    res.json({ message: 'Product deleted' })
  })
})

//Fitur Decrease stock
app.put('/products/:id/decrease', (req, res) => {
  const id = req.params.id

  db.query('SELECT stock FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err)

    if (result.length === 0) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const currentStock = result[0].stock

    // biar gak minus
    if (currentStock <= 0) {
      return res.status(400).json({ message: 'Stock already 0' })
    }

    const newStock = currentStock - 1

    console.log('currentStock:', currentStock)
    console.log('newStock:', newStock)

    db.query(
      'UPDATE products SET stock = ? WHERE id = ?',
      [newStock, id],
      (err2) => {
        if (err2) return res.status(500).json(err2)

        res.json({
          message: 'Stock decreased',
          oldStock: currentStock,
          newStock: newStock
        })
      }
    )
  })
})

//Fitur Edit produk
app.put('/products/:id', (req, res) => {
  const id = req.params.id
  const { name, stock } = req.body

  db.query(
    'UPDATE products SET name = ?, stock = ? WHERE id = ?',
    [name, stock, id],
    (err, result) => {
      if (err) return res.status(500).json(err)

      res.json({
        message: 'Product updated',
        id,
        name,
        stock
      })
    }
  )
})

//web server listen important!
app.listen(3000, () => {
  console.log('Server running on port 3000')
})