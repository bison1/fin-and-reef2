import React from 'react';
const products = [
  {id:1,name:'Surf Wax',price:'$9.99'},
  {id:2,name:'Leash',price:'$19.99'},
  {id:3,name:'Board Shorts',price:'$39.99'},
  {id:4,name:'Sunblock SPF50',price:'$14.99'}
];
export default function Shop(){
  return (
    <div className="container">
      <h1>Shop</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:12}}>
        {products.map(p=>(
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button className="button">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
