import React from 'react'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage.jsx'
import { IconHeart, IconArrow } from './Icons.jsx'
import { useStore } from '../data/store.jsx'
import { getCategory } from '../data/catalog.js'

export default function ProductCard({ product }) {
  const { isFavorite, toggleFavorite, addToCart } = useStore()
  const cat = getCategory(product.category)
  const fav = isFavorite(product.id)

  return (
    <article className="pc card">
      <div className="pc-media">
        <Link to={`/categorii/${product.category}/${product.slug}`} aria-label={product.name}>
          <ProductImage
            category={product.category}
            product={product.slug}
            file={product.photos[0].file}
            alt={product.photos[0].label}
            ratio="4 / 5"
            rounded={false}
          />
        </Link>

        <button
          className={`pc-fav ${fav ? 'is-active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={fav}
          aria-label={fav ? 'Elimină din favorite' : 'Adaugă la favorite'}
          title={fav ? 'Elimină din favorite' : 'Adaugă la favorite'}
        >
          <IconHeart style={{ fontSize: '1.1em' }} />
        </button>
      </div>

      <div className="pc-body">
        <span className="pc-cat">{cat?.name}</span>
        <h3 className="pc-name">
          <Link to={`/categorii/${product.category}/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="pc-short">{product.short}</p>

        <div className="pc-foot">
          <div className="pc-price">
            <span className="now">{product.price} RON</span>
            {product.oldPrice && <span className="old">{product.oldPrice} RON</span>}
          </div>
          <div className="pc-actions">
            <button
              className="pc-add"
              onClick={() => addToCart(product.id)}
              aria-label={`Adaugă ${product.name} în coș`}
              title="Adaugă în coș"
            >
              <IconArrow style={{ fontSize: '1em' }} />
            </button>
            <Link
              to={`/categorii/${product.category}/${product.slug}`}
              className="pc-view"
            >
              Vezi produsul
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
