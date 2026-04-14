import React from 'react'
import { useCMS } from '../contexts/CMSContext'

interface DraftPreviewBarProps {
    hasDraftChanges: boolean
}

export const DraftPreviewBar: React.FC<DraftPreviewBarProps> = ({ hasDraftChanges }) => {
    const { currentViewMode, switchViewMode } = useCMS()

    if (!hasDraftChanges) return null

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: '#1f2937',
            color: 'white',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            zIndex: 9999,
            fontSize: '14px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <span>📝 Draft Preview Mode</span>
            
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#374151',
                borderRadius: '6px',
                padding: '4px'
            }}>
                <button
                    onClick={() => switchViewMode('original')}
                    style={{
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: 'none',
                        backgroundColor: currentViewMode === 'original' ? '#3b82f6' : 'transparent',
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '12px'
                    }}
                >
                    Original
                </button>
                <button
                    onClick={() => switchViewMode('draft')}
                    style={{
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: 'none',
                        backgroundColor: currentViewMode === 'draft' ? '#3b82f6' : 'transparent',
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '12px'
                    }}
                >
                    Draft
                </button>
            </div>
        </div>
    )
}