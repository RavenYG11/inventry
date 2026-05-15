const express = require('express')
const db = require('./db')

const app = express()

app.use(express.json())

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
  const { name, stock } = req.body

  db.query(
    'INSERT INTO products (name, stock) VALUES (?, ?)',
    [name, stock],
    (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }
      res.json({
        message: 'Product added',
        id: result.insertId
      })
    }
  )
})

//web server listen important!
app.listen(3000, () => {
  console.log('Server running on port 3000')
})