'use client'

import { useState } from 'react'
import NoteModal from './NoteModal'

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

interface NotesListProps {
  notes: Note[]
  onDelete: (noteId: string) => void
  onUpdate: (noteId: string, title: string, content: string) => Promise<void>
  currentUserId: string
  currentUserEmail: string
}

export default function NotesList({ 
  notes, 
  onDelete, 
  onUpdate,
  currentUserId, 
  currentUserEmail 
}: NotesListProps) {
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }

  const handleNoteClick = (note: Note) => {
    setSelectedNote(note)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedNote(null)
  }

  const handleSaveNote = async (id: string, title: string, content: string) => {
    await onUpdate(id, title, content)
    // Update the note in the list
    if (selectedNote) {
      setSelectedNote({
        ...selectedNote,
        title,
        content,
        updatedAt: new Date().toISOString()
      })
    }
  }

  const handleDeleteNote = async (id: string) => {
    await onDelete(id)
    handleCloseModal()
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
          >
            <path
              d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4a9.971 9.971 0 00-.712-3.714M14 40H4v-4a6 6 0 0110.713-3.714M14 40v-4c0-1.313.253-2.566.713-3.714m0 0A9.971 9.971 0 0118 28a9.971 9.971 0 013.287 4.286m0 0A6 6 0 0124 36c.553 0 1.082-.052 1.594-.15"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No notes yet</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating your first note.</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-white overflow-hidden shadow rounded-lg border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => handleNoteClick(note)}
          >
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 truncate pr-2">
                  {note.title}
                </h3>
                <div className="flex-shrink-0">
                  {note.user.id === currentUserId && (
                    <div className="flex gap-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Your note
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-2">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {truncateText(note.content)}
                </p>
              </div>

              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <div className="flex items-center justify-between">
                  <span>By: {note.user.email}</span>
                  <span className="text-blue-600 hover:text-blue-800 font-medium">
                    Click to view →
                  </span>
                </div>
                <div>Created: {formatDate(note.createdAt)}</div>
                {note.updatedAt !== note.createdAt && (
                  <div>Updated: {formatDate(note.updatedAt)}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Note Modal */}
      <NoteModal
        isOpen={isModalOpen}
        note={selectedNote}
        onClose={handleCloseModal}
        onSave={handleSaveNote}
        onDelete={handleDeleteNote}
        currentUserEmail={currentUserEmail}
      />
    </>
  )
}