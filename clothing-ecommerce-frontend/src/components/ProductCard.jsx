import React from 'react'
import { Link } from 'react-router-dom'


const ProductCard = ({ product }) => {
const img = Array.isArray(product.imageUrl) ? product.imageUrl[0] : product.imageUrl
return (
<div className="w-48 bg-white rounded shadow p-3">
<Link to={`/product/${product._id}`}>
<img src={img} alt={product.name} className="h-40 w-full object-cover rounded" />
<h4 className="mt-2 font-semibold">{product.name}</h4>
</Link>
<div className="flex items-center justify-between mt-2">
<div className="text-sm text-gray-700">${product.price}</div>
<Link to={`/product/${product._id}`} className="text-xs text-blue-600">Details</Link>
</div>
</div>
)
}


export default ProductCard