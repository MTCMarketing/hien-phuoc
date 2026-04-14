import React from 'react'
import { CMSProvider } from './src/contexts/CMSContext'
import FontManager from './src/components/common/FontManager'
import type { GatsbyBrowser } from 'gatsby'

export const wrapRootElement: GatsbyBrowser['wrapRootElement'] = ({ element }) => {
    return (
        <CMSProvider>
            <FontManager />
            {element}
        </CMSProvider>
    )
}
