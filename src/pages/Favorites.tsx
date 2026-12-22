import {Link} from 'react-router-dom';
import {Heart,ArrowRight} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import {products} from '../data/products';
import {useShop} from '../store/useShop';
export default function Favorites(){const favorites=useShop(s=>s.favorites);const items=products.filter(p=>favorites.includes(p.id));return <section className="section container"><div className="page-title"><span className="eyebrow">SAVED WITH LOVE</span><h1>Your <em>favorites.</em></h1></div>{items.length?<div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><Heart size={50} strokeWidth={1.2}/><h2>No favorites yet.</h2><p>Tap the heart on anything that catches your eye.</p><Link className="btn btn-dark" to="/coffee">Find your favorites <ArrowRight size={18}/></Link></div>}</section>}
