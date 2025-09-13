'use client'

import dynamic from 'next/dynamic'

const AppContent = dynamic(() => import('@/components/AppContent'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-lg text-gray-600">Loading application...</div>
    </div>
  )
})

export default function Home() {
  return <AppContent />
}
