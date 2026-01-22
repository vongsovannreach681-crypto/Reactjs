import React from "react";

const Product = () => {
  return (
    <>
      <div className="max-w-7xl my-20 mx-auto">
       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {/* Product Card 1 */}
          <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
            <div className="relative overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80"
                alt="Smart Watch"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4">
                <button className="bg-white/90 text-gray-800 p-2 rounded-full shadow-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white">
                  <i className="fas fa-heart" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className="fas fa-shopping-cart" /> Add to Cart
                </button>
              </div>
              <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse-slow">
                NEW
              </span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Premium Smart Watch
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Fitness Tracker, Heart Rate Monitor
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-indigo-600">$199.99</p>
                  <p className="text-xs text-gray-400 line-through">$249.99</p>
                </div>
              </div>
              <div className="mt-3 flex items-center">
                <div className="flex text-yellow-400">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star-half-alt" />
                </div>
                <span className="text-gray-500 text-xs ml-2">
                  (142 reviews)
                </span>
              </div>
            </div>
          </div>
          {/* Product Card 2 */}
          <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
            <div className="relative overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80"
                alt="Wireless Headphones"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4">
                <button className="bg-white/90 text-gray-800 p-2 rounded-full shadow-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white">
                  <i className="fas fa-heart" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className="fas fa-shopping-cart" /> Add to Cart
                </button>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Noise Cancelling Headphones
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Bluetooth 5.0, 30hr Battery
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-indigo-600">$179.99</p>
                  <p className="text-xs text-gray-400 line-through">$219.99</p>
                </div>
              </div>
              <div className="mt-3 flex items-center">
                <div className="flex text-yellow-400">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="far fa-star" />
                </div>
                <span className="text-gray-500 text-xs ml-2">(89 reviews)</span>
              </div>
            </div>
          </div>
          {/* Product Card 3 */}
          <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
            <div className="relative overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1068&q=80"
                alt="DSLR Camera"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4">
                <button className="bg-white/90 text-gray-800 p-2 rounded-full shadow-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white">
                  <i className="fas fa-heart" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className="fas fa-shopping-cart" /> Add to Cart
                </button>
              </div>
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                SALE
              </span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Professional DSLR Camera
                  </h3>
                  <p className="text-gray-500 text-sm">
                    24.2MP, 4K Video, Wi-Fi
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-indigo-600">$899.99</p>
                  <p className="text-xs text-gray-400 line-through">
                    $1,199.99
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center">
                <div className="flex text-yellow-400">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
                <span className="text-gray-500 text-xs ml-2">
                  (256 reviews)
                </span>
              </div>
            </div>
          </div>
          {/* Product Card 4 - 3D Flip Card */}
          <div className="perspective-1000 h-[480px]">
            <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 group-hover:rotate-y-180">
              {/* Front of Card */}
              <div className="absolute w-full h-full backface-hidden bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative overflow-hidden h-80">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1026&q=80"
                    alt="MacBook Pro"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="bg-white/90 text-gray-800 p-2 rounded-full shadow-md">
                      <i className="fas fa-heart" />
                    </button>
                  </div>
                  <span className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    BESTSELLER
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        MacBook Pro 14"
                      </h3>
                      <p className="text-gray-500 text-sm">
                        M2 Pro chip, 16GB, 512GB SSD
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-indigo-600">
                        $1,999.00
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex text-yellow-400">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                    <span className="text-gray-500 text-xs ml-2">
                      (512 reviews)
                    </span>
                  </div>
                </div>
              </div>
              {/* Back of Card */}
              <div className="absolute w-full h-full backface-hidden bg-gray-50 rounded-xl shadow-lg overflow-hidden rotate-y-180 p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Product Details
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <i className="fas fa-microchip mt-1 mr-2 text-indigo-500" />
                    <span>M2 Pro chip with 10-core CPU, 16-core GPU</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-memory mt-1 mr-2 text-indigo-500" />
                    <span>16GB unified memory</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-hdd mt-1 mr-2 text-indigo-500" />
                    <span>512GB SSD storage</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-expand mt-1 mr-2 text-indigo-500" />
                    <span>14.2-inch Liquid Retina XDR display</span>
                  </li>
                </ul>
                <button className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className="fas fa-shopping-cart" /> Add to Cart
                </button>
                <button className="mt-2 w-full border border-indigo-600 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className="fas fa-info-circle" /> More Info
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Featured Product with Floating Animation */}
        <div className="mt-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className="text-white/90 font-semibold mb-2">
                LIMITED EDITION
              </span>
              <h2 className="text-3xl font-bold text-white mb-4">
                Premium Wireless Earbuds
              </h2>
              <p className="text-white/80 mb-6">
                Experience crystal-clear sound with our latest noise-cancelling
                technology and 24-hour battery life.
              </p>
              <div className="flex items-center mb-6">
                <div className="text-yellow-300 mr-2">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
                <span className="text-white/80 text-sm">
                  4.9/5 (1,240 reviews)
                </span>
              </div>
              <div className="flex items-end gap-4 mb-6">
                <span className="text-3xl font-bold text-white">$149.99</span>
                <span className="text-lg text-white/60 line-through">
                  $199.99
                </span>
                <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                  25% OFF
                </span>
              </div>
              <button className="bg-white text-indigo-600 py-3 px-6 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300 w-fit flex items-center gap-2">
                <i className="fas fa-bolt" /> Shop Now
              </button>
            </div>
            <div className="md:w-1/2 flex items-center justify-center p-8">
              <img
                src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1032&q=80"
                alt="Wireless Earbuds"
                className="max-h-80 object-contain animate-float"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Second Product */}
      
    </>
  );
};

export default Product;
