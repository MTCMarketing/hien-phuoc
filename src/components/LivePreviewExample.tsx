import React from 'react'
import { useLivePreview } from './useLivePreview'

/**
 * Example component showing how to use live preview with CMS data
 * This component will automatically update when CMS data changes
 */
export const LivePreviewExample: React.FC = () => {
    const { cmsData, lastUpdated } = useLivePreview()

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Live Preview Example</h2>
            
            {/* Display current header content */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Header Content:</h3>
                <div className="bg-gray-50 p-4 rounded">
                    <p><strong>Logo Vietnamese:</strong> {cmsData.global.headerContent.logoVietnamese}</p>
                    <p><strong>Logo English:</strong> {cmsData.global.headerContent.logoEnglish}</p>
                    <p><strong>Navigation Items:</strong> {cmsData.global.headerContent.navigationItems.length}</p>
                </div>
            </div>

            {/* Display home page title */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Home Page:</h3>
                <div className="bg-gray-50 p-4 rounded">
                    <p><strong>Title:</strong> {cmsData.pages.home.header.title}</p>
                    <p><strong>Mobile Title:</strong> {cmsData.pages.home.header.mobileTitle}</p>
                    <p><strong>Published:</strong> {cmsData.pages.home.header.published ? 'Yes' : 'No'}</p>
                </div>
            </div>

            {/* Display news items count */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">News Content:</h3>
                <div className="bg-gray-50 p-4 rounded">
                    <p><strong>Section Title:</strong> {cmsData.pages.home.newsContent.sectionTitle}</p>
                    <p><strong>News Items:</strong> {cmsData.pages.home.newsContent.items.length}</p>
                    <p><strong>Featured Items:</strong> {cmsData.pages.home.newsContent.items.filter(item => item.isFeatured).length}</p>
                </div>
            </div>

            {/* Display last updated time */}
            <div className="text-sm text-gray-500 border-t pt-4">
                <p>Last updated: {lastUpdated.toLocaleString()}</p>
                <p className="mt-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    Live preview active - changes will appear automatically
                </p>
            </div>
        </div>
    )
}

/**
 * Component that shows how to use CMS data for a specific page
 */
export const PagePreviewExample: React.FC<{ pageKey: keyof typeof cmsData.pages }> = ({ pageKey }) => {
    const { cmsData } = useLivePreview()
    const pageData = cmsData.pages[pageKey]

    return (
        <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">
                Page: {pageKey}
            </h3>
            <div className="space-y-2 text-sm">
                <p><strong>Title:</strong> {pageData.header.title}</p>
                <p><strong>Mobile Title:</strong> {pageData.header.mobileTitle}</p>
                <p><strong>Published:</strong> {pageData.header.published ? 'Yes' : 'No'}</p>
                <p><strong>Background Image:</strong> {pageData.header.backgroundImage ? 'Set' : 'Not set'}</p>
            </div>
        </div>
    )
}