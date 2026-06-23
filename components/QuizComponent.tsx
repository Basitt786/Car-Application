"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuizComponent = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showMore, setShowMore] = useState(false);

  // Saare car options yahan hain
  const allCarOptions = [
    { id: 'audi', name: 'Audi', color: 'from-gray-100 to-gray-200' },
    { id: 'bmw', name: 'BMW', color: 'from-red-50 to-gray-100' },
    { id: 'mercedes', name: 'Mercedes Benz', color: 'from-zinc-100 to-zinc-200' },
    { id: 'lamborghini', name: 'Lamborghini', color: 'from-yellow-50 to-gray-100' },
    { id: 'ferrari', name: 'Ferrari', color: 'from-red-100 to-red-200' },
    { id: 'mclaren', name: 'McLaren', color: 'from-red-100 to-red-200' },
    // Extra cars jo "Show More" par dikhengi
    { id: 'porsche', name: 'Porsche', color: 'from-zinc-100 to-gray-200' },
    { id: 'astonmartin', name: 'Aston Martin', color: 'from-green-50 to-gray-100' },
  ];

  // Pehle sirf 6 dikhenge, 'Show More' par saare dikhenge
  const displayedOptions = showMore ? allCarOptions : allCarOptions.slice(0, 6);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between p-6 font-sans overflow-hidden relative selection:bg-red-200">
      
      {/* Top Heading Section */}
      <header className="w-full max-w-md text-center mt-4">
        <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
          Personalized
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 tracking-tight">
          Find The <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 font-serif">Perfect</span> Mods
        </h1>
        <p className="text-sm italic text-gray-500 mt-2 font-serif">
          5 questions. Curated results.
        </p>
      </header>

      {/* Progress Bar Indicators */}
      <div className="w-full max-w-xs flex justify-between my-6 gap-2">
        {[1, 2, 3, 4, 5].map((step) => (
          <div key={step} className="h-[3px] flex-1 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full bg-red-600 transition-all duration-500 ${step === 1 ? 'w-full' : 'w-0'}`} />
          </div>
        ))}
      </div>

      {/* Main Question Box */}
      <main className="w-full max-w-md flex-1 flex flex-col justify-center items-center my-2">
        <span className="text-xs font-black tracking-widest text-gray-400 uppercase mb-2">
          Question 1 of 5
        </span>
        <h2 className="text-3xl font-black text-center text-gray-900 tracking-tight leading-tight mb-8">
          WHAT'S YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">CAR?</span>
        </h2>

        {/* 3D Style Grid Options */}
        <div className="grid grid-cols-2 gap-4 w-full px-2">
          <AnimatePresence>
            {displayedOptions.map((car) => (
              <motion.button
                key={car.id}
                layout // Smooth grid adjustment animation
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97, y: 2 }}
                onClick={() => setSelectedOption(car.id)}
                className={`
                  relative p-5 rounded-2xl font-bold text-gray-800 text-base min-h-[64px]
                  bg-gradient-to-b ${car.color}
                  border-b-4 border-gray-300 active:border-b-0
                  shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                  hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)]
                  transition-all duration-150 ease-out text-center flex items-center justify-center
                  ${selectedOption === car.id ? 'border-red-600 ring-2 ring-red-400 bg-none bg-red-50 text-red-900 border-b-2' : ''}
                `}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
              >
                {/* Inner 3D depth effect */}
                <span className="block transform translate-z-10">{car.name}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* Attractive 3D Show More Button */}
        {allCarOptions.length > 6 && (
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowMore(!showMore)}
            className="mt-8 px-8 py-3 rounded-xl font-extrabold text-white text-sm tracking-wider uppercase
              bg-gradient-to-r from-red-600 to-rose-500
              border-b-4 border-red-800 active:border-b-0
              shadow-[0_4px_15px_rgba(220,38,38,0.3)]
              hover:shadow-[0_6px_20px_rgba(220,38,38,0.4)]
              transition-all duration-150 ease-out text-center"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            <span className="block transform translate-z-10">
              {showMore ? 'Show Less ▲' : 'Show More ▼'}
            </span>
          </motion.button>
        )}
      </main>

      {/* Floating Offer Chat Bubble Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 left-6 z-50 max-w-[200px]"
          >
            <div className="bg-gradient-to-br from-red-500 to-rose-600 text-white p-4 rounded-2xl rounded-bl-none shadow-xl border border-red-400 relative group">
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute -top-2 -right-2 bg-white text-gray-700 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-md hover:bg-black hover:text-white transition-colors"
              >
                ✕
              </button>
              <p className="text-sm font-black leading-tight tracking-wide">
                $50 Off First Build
              </p>
              <div className="absolute -bottom-2 left-0 w-4 h-4 bg-red-500 transform rotate-45 -z-10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Floating Action Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-gradient-to-tr from-red-500 to-rose-600 text-white p-4 rounded-full shadow-[0_8px_30px_rgb(220,38,38,0.4)] z-40 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
        </svg>
      </motion.button>

    </div>
  );
};

export default QuizComponent;