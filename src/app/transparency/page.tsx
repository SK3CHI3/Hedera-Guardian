import Navigation from '@/components/Navigation'
import TransparencyViewer from '@/components/TransparencyViewer'

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="community" />
      <div className="container mx-auto px-4 py-8 lg:ml-64">
        <TransparencyViewer />
      </div>
    </div>
  )
}
