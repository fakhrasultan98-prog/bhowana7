import React from 'react'

const page = () => {
  return (
    <div>
      <div>
      <div className="min-h-screen bg-gray-600 flex items-center justify-center">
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
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          PAIB Tech AI
        </h1>

        <p className="text-yellow-700 text-center text-sm">
          Pak Artificial Intelligence Builders.AI with Mian ASIF Langrah.
          Here we learn about Agentic AI,AI-Agents, AI-Automation.
        </p>
</div>
      </div>
    </div>
    </div>
  )
}

export default page
