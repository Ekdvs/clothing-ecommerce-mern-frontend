import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import API from '../api/api'

const Home = () => {
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [size, setSize] = useState('')
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchProducts = async () => {
    try {
      const res = await API.get(
        `/products?q=${encodeURIComponent(q)}&category=${category}&size=${size}&page=${page}&limit=12`
      )
      setProducts(res.data.data.products)
      setTotalPages(res.data.data.pagination.totalPages)
    } catch (err) {
      console.error('❌ Failed to fetch products', err)
    }
  }

  useEffect(() => {
    fetchProducts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category, size, page])

  return (
    <div>
      {/* 🔍 Filters */}
      <div className="mb-4 flex gap-3">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search"
          className="border p-2 rounded flex-1"
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
        <select
          value={size}
          onChange={e => setSize(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Any size</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
      </div>

      {/* 🛍 Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map(p => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {/* 📄 Pagination */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          className="px-3 py-1 bg-white border rounded"
        >
          Prev
        </button>
        <div>
          Page {page} / {totalPages}
        </div>
        <button
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          className="px-3 py-1 bg-white border rounded"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Home
