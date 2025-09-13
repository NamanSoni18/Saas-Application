'use client'

import { useState, useEffect } from 'react'
import NotesList from './NotesList'
import CreateNoteForm from './CreateNoteForm'
import InviteUser from './InviteUser'

interface User {
  id: string
  email: string
  role: string
  tenant: {
    id: string
    name: string
    slug: string
    plan: string
    noteLimit?: number
  }
}

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  user: {
    id: string
    email: string
  }
}

interface DashboardProps {
  user: User
  token: string
  onLogout: () => void
}

export default function Dashboard({ user, token, onLogout }: DashboardProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)

  // Handle hydration safely - removed since we're using NoSSR wrapper

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to fetch notes')
        return
      }

      setNotes(data.notes)
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotes()
  }, [token])

  const handleCreateNote = async (title: string, content: string) => {
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.needsUpgrade) {
          setShowUpgradePrompt(true)
        }
        setError(data.error || 'Failed to create note')
        return
      }

      setNotes([data.note, ...notes])
      setShowCreateForm(false)
      setError('')
    } catch (error) {
      setError('Network error. Please try again.')
    }
  }

  const handleDeleteNote = async (noteId: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || 'Failed to delete note')
        return
      }

      setNotes(notes.filter(note => note.id !== noteId))
      setError('')
    } catch (error) {
      setError('Network error. Please try again.')
    }
  }

  const handleUpdateNote = async (noteId: string, title: string, content: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update note')
      }

      const updatedNote = await response.json()
      setNotes(notes.map(note => 
        note.id === noteId ? { ...note, ...updatedNote } : note
      ))
      setError('')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Network error. Please try again.')
      throw error
    }
  }

  const handleUpgradeTenant = async () => {
    try {
      const response = await fetch(`/api/tenants/${user.tenant.slug}/upgrade`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to upgrade tenant')
        return
      }

      // Update user in localStorage
      const updatedUser = { ...user, tenant: { ...user.tenant, plan: 'pro' } }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      setShowUpgradePrompt(false)
      setError('')
      alert('Successfully upgraded to Pro plan!')
    } catch (error) {
      setError('Network error. Please try again.')
    }
  }

  const canUpgrade = user.role === 'admin' && user.tenant.plan === 'free'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Notes Dashboard</h1>
              <p className="mt-1 text-sm text-gray-600">
                {user.tenant.name} ({user.tenant.plan.toUpperCase()} Plan) - {user.email} ({user.role})
              </p>
            </div>
            <button
              onClick={onLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Upgrade Prompt */}
        {showUpgradePrompt && canUpgrade && (
          <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-yellow-800">Upgrade to Pro</h3>
                <p className="text-yellow-700">
                  You&apos;ve reached your Free plan limit. Upgrade to Pro for unlimited notes!
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handleUpgradeTenant}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  Upgrade Now
                </button>
                <button
                  onClick={() => setShowUpgradePrompt(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="mb-6 flex justify-between items-center">
          <div className="text-lg font-medium text-gray-900">
            Your Notes ({notes.length}
            {user.tenant.plan === 'free' && user.tenant.noteLimit && user.tenant.noteLimit > 0 && (
              <span className="text-gray-500">/{user.tenant.noteLimit}</span>
            )})
          </div>
          <div className="flex space-x-2">
            {canUpgrade && (
              <button
                onClick={() => setShowUpgradePrompt(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-yellow-700 bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
              >
                Upgrade to Pro
              </button>
            )}
            {user.role === 'admin' && (
              <InviteUser
                token={token}
                onUserInvited={fetchNotes}
                tenantName={user.tenant.name}
              />
            )}
            <button
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Note
            </button>
          </div>
        </div>

        {/* Create Note Form Modal */}
        {showCreateForm && (
          <CreateNoteForm
            onSubmit={handleCreateNote}
            onCancel={() => setShowCreateForm(false)}
          />
        )}

        {/* Notes List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600">Loading notes...</div>
          </div>
        ) : (
          <NotesList 
            notes={notes} 
            onDelete={handleDeleteNote}
            onUpdate={handleUpdateNote}
            currentUserId={user.id}
            currentUserEmail={user.email}
          />
        )}
      </main>
    </div>
  )
}