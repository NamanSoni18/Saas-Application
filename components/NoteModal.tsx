'use client'

import { useState, useEffect } from 'react'

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  user: {
    email: string
  }
}

interface NoteModalProps {
  isOpen: boolean
  note: Note | null
  onClose: () => void
  onSave: (id: string, title: string, content: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  currentUserEmail: string
}

export default function NoteModal({ 
  isOpen, 
  note, 
  onClose, 
  onSave, 
  onDelete, 
  currentUserEmail 
}: NoteModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  // Initialize edit fields when note changes
  useEffect(() => {
    if (note && isOpen) {
      setEditTitle(note.title)
      setEditContent(note.content)
      setIsEditing(false)
    }
  }, [note, isOpen])

  if (!isOpen || !note) return null

  const canEdit = note.user.email === currentUserEmail

  const handleSave = async () => {
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Title and content cannot be empty')
      return
    }

    setIsSaving(true)
    try {
      await onSave(note.id, editTitle.trim(), editContent.trim())
      setIsEditing(false)
    } catch (error) {
      alert('Failed to save note')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this note?')) return

    setIsDeleting(true)
    try {
      await onDelete(note.id)
      onClose()
    } catch (error) {
      alert('Failed to delete note')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(note.title)
    setEditContent(note.content)
    setIsEditing(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full text-xl font-semibold border rounded px-2 py-1 text-black"
                placeholder="Note title..."
              />
            ) : (
              <h2 className="text-xl font-semibold truncate text-black">
                {note.title}
              </h2>
            )}
            <p className="text-sm text-gray-500 mt-1">
              By {note.user.email} • {new Date(note.createdAt).toLocaleDateString()}
              {note.updatedAt !== note.createdAt && (
                <span> • Updated {new Date(note.updatedAt).toLocaleDateString()}</span>
              )}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 text-gray-400 hover:text-gray-600 text-2xl"
          >
            X
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isEditing ? (
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full h-64 border rounded px-3 py-2 resize-none text-black"
              placeholder="Note content..."
            />
          ) : (
            <div className="prose max-w-none">
              <p className="whitespace-pre-wrap text-black">
                {note.content}
              </p>
            </div>
          )}
        </div>

        {/* Footer with Actions */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <div className="text-sm text-gray-500">
            {canEdit ? 'You can edit this note' : 'Read-only (not your note)'}
          </div>
          
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving || !editTitle.trim() || !editContent.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </>
            ) : (
              <>
                {canEdit && (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50 disabled:opacity-50"
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}