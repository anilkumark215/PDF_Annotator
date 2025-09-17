/**
 * Viewer Page Component
 * 
 * PDF viewer with highlighting functionality using react-pdf-highlighter
 */

import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PdfLoader, PdfHighlighter } from 'react-pdf-highlighter'
import { pdfAPI, highlightAPI } from '../services/api'
import { Button } from '../components/ui/button'
import { ArrowLeft } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const Tip = ({ compact, message, onConfirm, onOpen }) => {
  return (
    <div
      className={`absolute z-10 bg-white border border-gray-200 rounded-lg shadow-lg p-3 ${
        compact ? 'max-w-xs' : 'max-w-sm'
      }`}
      style={{
        transform: 'translate(-50%, -100%)',
        marginTop: '-10px'
      }}
    >
      <div className="space-y-2">
        <div className="text-sm text-gray-700">
          {message}
        </div>
        <div className="flex gap-2">
          <Button
            onClick={onConfirm}
            size="sm"
            className="text-xs"
          >
            Add Highlight
          </Button>
          {onOpen && (
            <Button
              onClick={onOpen}
              size="sm"
              variant="outline"
              className="text-xs"
            >
              View
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

const Highlight = ({ position, onClick, children }) => {
  return (
    <div
      className="absolute bg-yellow-200 opacity-50 hover:opacity-75 cursor-pointer transition-opacity"
      style={{
        left: `${position.left}px`,
        top: `${position.top}px`,
        width: `${position.width}px`,
        height: `${position.height}px`,
      }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

const Viewer = () => {
  const { uuid } = useParams()
  const [pdf, setPdf] = useState(null)
  const [highlights, setHighlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadPDF()
    loadHighlights()
  }, [uuid])

  const loadPDF = async () => {
    try {
      const response = await pdfAPI.getByUUID(uuid)
      setPdf(response.data.pdf)
    } catch (err) {
      setError('Failed to load PDF')
    } finally {
      setLoading(false)
    }
  }

  const loadHighlights = async () => {
    try {
      const response = await highlightAPI.getByPDF(uuid)
      setHighlights(response.data.highlights)
    } catch (err) {
      console.error('Failed to load highlights:', err)
    }
  }

  const addHighlight = async (highlight) => {
    try {
      const highlightData = {
        pdfUuid: uuid,
        selectedText: highlight.content.text,
        highlightAreas: highlight.position.rects.map(rect => ({
          height: rect.height,
          left: rect.left,
          top: rect.top,
          width: rect.width,
          pageIndex: rect.pageIndex || 0
        })),
        selectionData: {
          startPageIndex: 0,
          startOffset: 0,
          startDivIndex: 0,
          endPageIndex: 0,
          endOffset: highlight.content.text.length,
          endDivIndex: 0
        },
        pageNumber: 1,
        color: '#ffff00',
        comment: ''
      }

      await highlightAPI.create(highlightData)
      await loadHighlights()
    } catch (err) {
      console.error('Failed to save highlight:', err)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-muted-foreground">Loading PDF...</div>
      </div>
    )
  }

  if (error || !pdf) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-lg text-red-600 mb-4">{error || 'PDF not found'}</div>
        <Link to="/library">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Library
          </Button>
        </Link>
      </div>
    )
  }

  const pdfUrl = `${API_URL}/files/${pdf.uuid}`

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/library">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Library
            </Button>
          </Link>
          <div>
            <h1 className="font-semibold">{pdf.displayName}</h1>
            <p className="text-sm text-muted-foreground">
              {highlights.length} highlights
            </p>
          </div>
        </div>
      </header>

      {/* PDF Viewer */}
      <div className="flex-1">
        <PdfLoader url={pdfUrl} beforeLoad={<div>Loading PDF...</div>}>
          {(pdfDocument) => (
            <PdfHighlighter
              pdfDocument={pdfDocument}
              enableAreaSelection={(event) => event.altKey}
              onScrollChange={() => {}}
              scrollRef={() => {}}
              onSelectionFinished={(
                position,
                content,
                hideTipAndSelection,
                transformSelection
              ) => (
                <Tip
                  onConfirm={() => {
                    addHighlight({
                      content,
                      position,
                    })
                    hideTipAndSelection()
                  }}
                  message={`Selected: "${content.text.slice(0, 100)}${
                    content.text.length > 100 ? '...' : ''
                  }"`}
                />
              )}
              highlightTransform={(
                highlight,
                index,
                setTip,
                hideTip,
                viewportToScaled,
                screenshot,
                isScrolledTo
              ) => {
                const component = (
                  <Highlight
                    key={index}
                    position={highlight.position}
                    onClick={() => {
                      setTip(highlight, (highlight) => (
                        <div className="bg-white border rounded p-2 shadow-lg">
                          <div className="text-sm font-medium mb-1">Highlight</div>
                          <div className="text-xs text-gray-600">
                            "{highlight.content?.text || highlight.selectedText}"
                          </div>
                        </div>
                      ))
                    }}
                  />
                )

                return component
              }}
              highlights={highlights.map(h => ({
                content: { text: h.selectedText },
                position: {
                  boundingRect: h.highlightAreas[0],
                  rects: h.highlightAreas,
                  pageNumber: h.pageNumber
                },
                comment: { text: h.comment, emoji: "" },
                id: h.highlightId
              }))}
            />
          )}
        </PdfLoader>
      </div>
    </div>
  )
}

export default Viewer
