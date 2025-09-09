"use client";
import Link from "next/link";
import { useState } from "react";
//import { FaHome, FaBox, FaClipboardList, FaShoppingCart } from "react-icons/fa";

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);

  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
    <div
      className={`h-screen bg-purple-900 text-white flex flex-col transition-all duration-300 
        ${isExpanded ? "w-48" : "w-16"}`}
          onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => {
        setIsExpanded(false);
        setIsProductsOpen(false); 
      }}
    >
      <div className="flex flex-col space-y-2 mt-4">
         <Link href="/home">
            <div className="flex items-center gap-2 px-3 py-2 hover:bg-purple-400 cursor-pointer">
                 🏠
                   {isExpanded && <span>Home Page</span>}
                  </div>
                          </Link>
        
        <div>

       <div
          className="flex items-center gap-2 px-3 py-2 hover:bg-purple-400 cursor-pointer"
           onClick={() => setIsProductsOpen(!isProductsOpen)}
              >
          🛒
                 {isExpanded && <span>  Products🔻 </span>}
                    </div>

    {isProductsOpen && (
      <div className="ml-6 mt-1 flex flex-col">
      <Link
        href="/products/toys"
        className="py-1 px-2 hover:bg-purple-300 rounded cursor-pointer"
      >Toys</Link>
      <Link href="/products/stationery" className="py-1 px-2 hover:bg-purple-300 cursor-pointer">
      Stationery</Link>
      <Link href="/products/books" className="py-1 px-2 hover:bg-purple-300 cursor-pointer">
      Books</Link>
      <Link href="/products/decors" className="py-1 px-2 hover:bg-purple-300 cursor-pointer">
      Decoratives</Link>
    </div>
  )}
</div>

         <div className="flex flex-col">
            <Link
                 href="/stock"
                   className="flex items-center gap-2 px-3 py-2 hover:bg-purple-400 cursor-pointer"
                       >
                      🗃️
                  {isExpanded && <span>Stock</span>}
              </Link>
           </div>
        
        
       
        
        <div className="flex flex-col">
          <Link
              href="/billing"
                  className="flex items-center gap-2 px-3 py-2 hover:bg-purple-400 cursor-pointer"
                    >
                    💰

                  {isExpanded && <span>Billing</span>}
            </Link> 
        </div>
      </div>
    </div>
  );
}
