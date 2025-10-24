'use client'

import RegisterForm from '@/components/auth/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-carbon-50 via-carbon-100 to-mangrove-100 p-5 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Carbon Guardian
          </h1>
          <p className="text-gray-600 text-lg">
            Join the movement for sustainable environmental impact
          </p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}
