'use client'

import { useState } from 'react'
import LoginForm from '@/components/auth/LoginForm'
import TestUsers from '@/components/TestUsers'

export default function LoginPage() {
  const [selectedUser, setSelectedUser] = useState<{email: string, password: string} | null>(null)

  const handleUserSelect = (user: {email: string, password: string}) => {
    setSelectedUser(user)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-carbon-50 via-carbon-100 to-mangrove-100 p-5 flex items-center justify-center">
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl w-full items-start">
        {/* Login Form */}
        <div className="bg-white p-10 rounded-xl shadow-lg border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Carbon Guardian
            </h1>
            <p className="text-gray-600 text-lg">
              Sign in to continue your environmental impact journey
            </p>
          </div>
          <LoginForm selectedUser={selectedUser} />
        </div>

        {/* Test Users */}
        <div>
          <TestUsers onUserSelect={handleUserSelect} />
        </div>
      </div>
    </div>
  )
}
