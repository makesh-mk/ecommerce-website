  import React, { useEffect, useState } from 'react';
import Applyitem from "../components/Applyitem";
import perfume from "../assets/Perfume-image/perfume-1.jpg";
import perfume1 from "../assets/Perfume-image/perfume-2.jpg";
import perfume2 from "../assets/Perfume-image/perfume-3.jpg";
import perfume3 from "../assets/Perfume-image/perfume-4.jpg";
import perfume4 from "../assets/Perfume-image/perfume-5.jpg";
import perfume5 from "../assets/Perfume-image/perfume-6.jpg";
import perfume6 from "../assets/Perfume-image/perfume-7.jpg";
import perfume7 from "../assets/Perfume-image/perfume-8.jpg";
import perfume8 from "../assets/Perfume-image/perfume-9.jpg";
import Pagetitle from '../components/Pagetitle';

// watch
import watch1 from "../assets/watch/watch1.jpg";
import watch2 from "../assets/watch/watch2.jpg";
import watch3 from "../assets/watch/watch3.jpg";
import watch4 from "../assets/watch/watch4.jpg";
import watch5 from "../assets/watch/watch5.jpg";
import watch6 from "../assets/watch/watch6.jpg";
import watch7 from "../assets/watch/watch7.jpg";
import watch8 from "../assets/watch/watch8.jpg";
import watch9 from "../assets/watch/watch9.jpg";
import watch10 from "../assets/watch/watch10.jpg";
import watch11 from "../assets/watch/watch11.jpg";
import Errormsg from '../components/Errormsg';


const Product = ({searchtext}) => {

    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
   

   const items = [
     { id: 1,
      image: perfume,  
      name: "Rose Aura", 
      price: 99,
      reviews: 90, 
      rating:"⭐⭐⭐⭐⭐",
      description: "A soft floral fragrance with a fresh, elegant touch." },
     { id: 2, 
      image: perfume1, 
      name: "Blue Ocean Mist", 
      price: 999,
      reviews: 150, 
      rating:"⭐⭐⭐⭐",
      description: "A bold and refreshing scent with cool aquatic notes." },
     { id: 3, 
      image: perfume2, 
      name: "Crimson Bloom", 
      price: 499,
      reviews: 130, 
      rating:"⭐⭐⭐",
      description: "Rich floral aroma blended with deep sensual tones." },
     { id: 4, 
      image: perfume3, 
      name: "Soft Blush", 
      price: 899,
      reviews: 80, 
      rating:"⭐⭐⭐⭐",
      description: "Light, sweet, and refreshing fragrance." },
     { id: 5, 
      image: perfume4, 
      name: "Midnight Noir",  
      price: 799,
      reviews: 130,
      rating:"⭐⭐⭐⭐⭐",
      description: "Strong woody fragrance with a modern masculine feel." },
     { id: 6, 
      image: perfume5, 
      name: "Golden Essence",  
      price: 199,
      reviews: 90,
      rating:"⭐⭐⭐⭐", 
      description: "Warm oriental scent with a luxurious finish." },
     { id: 7, 
      image: perfume6, 
      name: "Citrus Spark",  
      price: 499,
      reviews: 120,
      rating:"⭐⭐⭐⭐⭐", 
      description: "Fresh citrus notes blended with soft sweetness." },
     { id: 8, 
      image: perfume7, 
      name: "Emerald Fresh", 
      price: 299,
      reviews: 80,
      rating:"⭐⭐⭐⭐",  
      description: "Cool, green fragrance inspired by nature." },
     { id: 9, 
      image: perfume8, 
      name: "Velvet Petals",  
      price: 199,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Romantic and playful fragrance with floral sweetness." },
      { id: 10, 
      image: watch1, 
      name: "Midnight Chrono",  
      price: 14999,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: " Analog display - Leather strap - Water resistant (50m)" },
      { id: 11, 
      image: watch2, 
      name: "Classic Silver Dial",  
      price: 9499,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Minimal white dial - Stainless steel case - Date display" },
      { id: 12, 
      image: watch3, 
      name: "Ocean Blue Sport",  
      price: 12999,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Blue dial - Stainless steel strap - Luminous hands" },
      { id: 13, 
      image: watch4, 
      name: "Steel Chain Chronograph",  
      price: 18499,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Chronograph functions - Heavy steel bracelet - Scratch-resistant glass" },
      { id: 14, 
      image: watch5, 
      name: "Emerald Dive Pro",  
      price: 16999,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Sporty diver-style watch with water resistance and bold green dial." },
      { id: 15, 
      image: watch6, 
      name: "Orange Accent Racer",  
      price: 13499,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Sporty design - Silicone strap - Shock resistant" },
      { id: 16, 
      image: watch7, 
      name: "Vintage Gold Classic",  
      price: 12999,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Gold-tone dial -Premium leather strap - Retro luxury look" },
      { id: 17, 
      image: watch8, 
      name: "Skeleton Mechanical",  
      price: 27999,
      reviews: 100,
      rating:"⭐⭐⭐⭐", 
      description: "Open skeleton dial - Automatic movement - Luxury series" },
     ];

     // debounding method search:
     
     const [searchfilter, setSearchfilter] = useState(items);

     useEffect(() => {
      const timer = setTimeout(() => {
      const result = items.filter((item) =>
      item.name?.toLowerCase().includes(searchtext.toLowerCase()) );
      setSearchfilter(result); }, 500);
      return () => clearTimeout(timer);
     }, [searchtext]);

     const handleBuyNow = (item) => {
     setSelectedItem(item);
     setShowModal(true);
     };

     const closeModal = () => {
     setShowModal(false);
     setSelectedItem(null);
     };

     return (
     <>
     <Pagetitle title={"Product | E-commerce"}/>
     <div>

     
      {searchfilter.length>0?(
        <>
          <div className="item-product">
        {searchfilter.map((item) => (
          <div key={item.id} className='product'>
            <img src={item.image} alt={item.name}  className='product-img'/>
           <div className='child-pro'>
             <h3 className='child-head'>{item.name}</h3>
            <p className='child-para'>{item.description}</p>
            <button className='product-btn' onClick={()=>handleBuyNow(item)}>Buy now</button>
           </div>
          </div>
        ))}
      </div>
        </>
      ):(
        <>
         <Errormsg/>
        </>
      )}

      {showModal && (
        <Applyitem items={selectedItem} onClose={closeModal} />
      )}
     </div>
     </>
     );
};

export default Product;
