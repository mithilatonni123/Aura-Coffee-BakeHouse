import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Category, products } from '../data/products';

export default function Catalog({ category }: { category: Category }) {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('All');
  const [sort, setSort] = useState('featured');

  const groups = [
    'All',
    ...new Set(products.filter((p) => p.category === category).map((p) => p.group)),
  ];

  const filtered = useMemo(() => {
    const arr = products.filter(
      (p) =>
        p.category === category &&
        (group === 'All' || p.group === group) &&
        (p.name + ' ' + p.description + ' ' + p.tags.join(' '))
          .toLowerCase()
          .includes(search.toLowerCase())
    );

    if (sort === 'low') arr.sort((a, b) => a.price - b.price);
    if (sort === 'high') arr.sort((a, b) => b.price - a.price);
    if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating);

    return arr;
  }, [category, group, search, sort]);

  return (
    <>
      <div className="catalog-banner">
        <div className="container">
          <span className="eyebrow">HANDPICKED FOR YOUR HAPPINESS</span>
          <h1>
            {category === 'Coffee' ? (
              <>
                Discover Your <em>Perfect Brew.</em>
              </>
            ) : category === 'Bakery' ? (
              <>
                Fresh from <em>the oven.</em>
              </>
            ) : (
              <>
                {category} <em>collection.</em>
              </>
            )}
          </h1>
          <p>
            {category === 'Coffee'
              ? 'From bold espresso to dreamy iced lattes. Find your perfect cup.'
              : category === 'Bakery'
              ? 'Flaky, buttery, sweet, and made for moments worth savoring.'
              : 'Explore beautifully curated treats, special bundles and delicious savings.'}
          </p>
        </div>
      </div>

      <section className="section container catalog-section">
        <div className="catalog-controls">
          <div className="searchbox">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${category.toLowerCase()}...`}
              aria-label="Search products"
            />
            {search && (
              <button aria-label="Clear search" onClick={() => setSearch('')}>
                <X size={17} />
              </button>
            )}
          </div>

          <label className="sortbox">
            <SlidersHorizontal size={18} />
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <div className="filter-tabs">
          {groups.map((g) => (
            <button
              key={g}
              className={group === g ? 'active' : ''}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="results-label">
          Showing {filtered.length} delicious {filtered.length === 1 ? 'item' : 'items'}
        </div>

        {filtered.length ? (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Nothing brewing here yet.</h3>
            <p>Try another search or category.</p>
            <button
              className="btn btn-dark"
              onClick={() => {
                setSearch('');
                setGroup('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}