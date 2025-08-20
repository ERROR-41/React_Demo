import React, { useState } from 'react'

const Filterproduct = () => {
  let products = [
    { id: 1, title: "iphone-14", category: "mobile", price: 15000 },
    { id: 2, title: "HP probook 15", price: 16000, category: "laptop" },
    { id: 3, title: "Mi Tab", price: 17000, category: 'tablets'},
  ];

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeCategory, setActiveCategory] = useState('all');

  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) => product.category === category);
      setFilteredProducts(filtered);
    }
  }

  return (
    <div>
      <div className="filter-buttons">
        <button 
          className={activeCategory === 'all' ? 'active' : ''} 
          onClick={() => handleFilter('all')}
        >
          All
        </button>
        <button 
          className={activeCategory === 'mobile' ? 'active' : ''} 
          onClick={() => handleFilter('mobile')}
        >
          Mobile
        </button>
        <button 
          className={activeCategory === 'laptop' ? 'active' : ''} 
          onClick={() => handleFilter('laptop')}
        >
          Laptop
        </button>
        <button 
          className={activeCategory === 'tablets' ? 'active' : ''} 
          onClick={() => handleFilter('tablets')}
        >
          Tablets
        </button>
      </div>
      
      <div className="products">
        {filteredProducts.map((data) => (
          <div key={data.id} className="product-card">
            <h1>{data.title}</h1>
            <p>Price: ${data.price}</p>
            <p>Category: {data.category}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Filterproduct