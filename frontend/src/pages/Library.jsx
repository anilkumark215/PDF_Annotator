/**
 * Library Page Component
 * 
 * Displays user's PDF library with upload functionality
 */

import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { pdfAPI } from '../services/api'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'

const Library = () => {
  const { user, logout } = useAuth()
  const [pdfs, setPdfs] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadPDFs()
  }, [])

  const loadPDFs = async () => {
    try {
      const response = await pdfAPI.list()
      setPdfs(response.data.pdfs)
    } catch (err) {
      setError('Failed to load PDFs')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      setError('Please select a PDF file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB')
      return
    }

    setUploading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('pdf', file)
      formData.append('displayName', file.name.replace('.pdf', ''))

      const response = await pdfAPI.upload(formData)

      // Refresh the PDF list
      await loadPDFs()
    } catch (err) {
      setError(err.message || 'Failed to upload PDF')
    } finally {
      setUploading(false)
      // Reset file input
      e.target.value = ''
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-muted-foreground">Loading your library...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">PDF Annotator</h1>
              <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
            </div>
            <Button onClick={logout} variant="outline">
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Upload PDF</CardTitle>
            <CardDescription>
              Upload a PDF file to start annotating (max 10MB)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileUpload}
                disabled={uploading}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
              {uploading && (
                <div className="text-sm text-muted-foreground">
                  Uploading PDF...
                </div>
              )}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-md text-sm">
                  {error}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* PDF Library */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your PDF Library</h2>

          {pdfs.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="text-muted-foreground text-center">
                  <p className="text-lg mb-2">No PDFs uploaded yet</p>
                  <p className="text-sm">Upload your first PDF to get started!</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pdfs.map((pdf) => (
                <Card key={pdf.uuid} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">
                      {pdf.displayName}
                    </CardTitle>
                    <CardDescription>
                      <div className="space-y-1 text-xs">
                        <p>Size: {formatFileSize(pdf.fileSize)}</p>
                        <p>Uploaded: {formatDate(pdf.uploadDate)}</p>
                        <p>Highlights: {pdf.highlightCount || 0}</p>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link to={`/view/${pdf.uuid}`}>
                      <Button className="w-full">
                        Open PDF
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Library
