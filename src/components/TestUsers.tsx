'use client'

import { useState } from 'react'

interface TestUser {
  email: string
  password: string
  role: string
  name: string
  organization: string
}

const testUsers: TestUser[] = [
  {
    email: 'test@example.com',
    password: 'password123',
    role: 'community',
    name: 'Test User',
    organization: 'Test Organization'
  },
  {
    email: 'corporate@example.com',
    password: 'corporate123',
    role: 'corporate',
    name: 'Corporate Buyer',
    organization: 'Green Corp Ltd'
  },
  {
    email: 'ngo@example.com',
    password: 'ngo123',
    role: 'ngo',
    name: 'NGO Partner',
    organization: 'Environmental Foundation'
  },
  {
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User',
    organization: 'Carbon Guardian'
  }
]

interface TestUsersProps {
  onUserSelect: (user: TestUser) => void
}

export default function TestUsers({ onUserSelect }: TestUsersProps) {
  const [selectedUser, setSelectedUser] = useState<TestUser | null>(null)

  const handleUserClick = (user: TestUser) => {
    setSelectedUser(user)
    onUserSelect(user)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'community': return 'bg-green-100 text-green-800 border-green-200'
      case 'corporate': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'ngo': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'admin': return 'bg-purple-100 text-purple-800 border-purple-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Test Users</h3>
      <p className="text-sm text-gray-600 mb-4">Click any user to auto-fill login form</p>
      
      <div className="space-y-3">
        {testUsers.map((user, index) => (
          <div
            key={index}
            onClick={() => handleUserClick(user)}
            className={`p-3 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
              selectedUser?.email === user.email 
                ? 'ring-2 ring-carbon-500 border-carbon-300' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900">{user.name}</div>
                <div className="text-sm text-gray-600">{user.organization}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getRoleColor(user.role)}`}>
                {user.role}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {selectedUser && (
        <div className="mt-4 p-3 bg-carbon-50 border border-carbon-200 rounded-lg">
          <div className="text-sm font-medium text-carbon-800">Selected User:</div>
          <div className="text-sm text-carbon-700">
            {selectedUser.name} ({selectedUser.role})
          </div>
          <div className="text-xs text-carbon-600 mt-1">
            Email: {selectedUser.email} | Password: {selectedUser.password}
          </div>
        </div>
      )}
    </div>
  )
}







