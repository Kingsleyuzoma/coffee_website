
"use client";
import { assets } from '@/public/assests/assests';
import Image from 'next/image';
import Link from 'next/link';

const Product = () => {
  return (
    <div className="card-list">
      <Link href="/products" className="card-item">
        <Image src={assets.coffee2} alt="Coffee Hero" />
        <span className="developer">Developer</span>
        <h3>A "Developer" Codes software and Websites</h3>
        <div className="arrow">
           <i className="fas fa-arrow-right card-icon" ></i>
        </div>
      </Link>
      <Link href="/products" className="card-item">
      <Image src={assets.coffee3} alt="Coffee Hero" />
          <span className="designer">Designer</span>
          <h3>A "Designer" Designs and creates visual content</h3>
          <div className="arrow">
             <i className="fas fa-arrow-right card-icon"></i>
          </div>
       </Link>
        <Link href="/products" className="card-item">
        <Image src={assets.coffee2} alt="Coffee Hero" />
           <span className="editor">Editor</span>
           <h3>An"Editor" Edits and Proofreads content</h3>
           <div className="arrow">
              <i className="fas fa-arrow-right card-icon"></i>
           </div>
        </Link>
    </div>
  )
}

export default Product
