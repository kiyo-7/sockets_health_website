import React from 'react'

export default function Footer() {
  return (

<div className="bg-gray-900 text-white rounded-md mt-20 py-8">
        <div className="max-w-[1040px] mx-auto flex flex-col md:flex-row justify-between items-center px-6 space-y-4 md:space-y-0">
          <p>&copy; 2025 MediNest. All rights reserved.</p>
          <div className="space-x-4 text-sm">
            <a href="#" className="hover:text-indigo-400">Privacy</a>
            <a href="#" className="hover:text-indigo-400">Terms</a>
            <a href="#" className="hover:text-indigo-400">Support</a>
          </div>
        </div>
      </div>
  )
}
