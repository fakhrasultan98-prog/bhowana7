import React from 'react'

const page = () => {
  return (
    <div>
    <div>
      <div className="min-h-screen bg-blue-700 flex items-center justify-center">
      {/* White Box */}
      <div className="bg-white w-[350px] h-[400px] rounded-xl shadow-lg p-6 flex flex-col items-center">
        
        {/* Image */}
        <div className="w-32 h-32 relative mb-4">
          <img
            src="/AI DEV.jpg"
            alt="Profile"
            
            className="object-cover rounded-1g"
          />
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Contact
        </h1>

        <p className="text-gray-600 text-center text-sm">
          You can contact to PAIB Tech on its official page to learn about AI .
        </p>
</div>
      </div>
    </div>  
    </div>
  )
}

export default page
