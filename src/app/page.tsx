import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-yellow-700 flex items-center justify-center">
      {/* White Box */}
      <div className="bg-white w-[350px] h-[400px] rounded-xl shadow-lg p-6 flex flex-col items-center">
        
        {/* Image */}
        <div className="w-32 h-32 relative mb-4">
          <img
            src="/paib.jpeg"
            alt="Profile"
            
            className="object-cover rounded-1g"
          />
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-green-800 mb-2">
          Welcome
        </h1>

        <p className="text-red-600 text-center text-sm">
          This is my Next.js project.  
          I can write any text here and customize it easily.
        </p>
</div>
      </div>
    </div>
  )
}

export default page
