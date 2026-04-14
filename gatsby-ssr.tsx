import React from 'react'
import { CMSProvider } from './src/contexts/CMSContext'
import FontManager from './src/components/common/FontManager'
import type { GatsbySSR } from 'gatsby'

export const wrapRootElement: GatsbySSR['wrapRootElement'] = ({ element }) => {
    return (
        <CMSProvider>
            <FontManager />
            {element}
        </CMSProvider>
    )
}

export const onRenderBody: GatsbySSR['onRenderBody'] = ({ setHeadComponents }) => {
    setHeadComponents([
        <link
            key="favicon"
            rel="icon"
            type="image/png"
            href="/images/image_15.png"
        />,
    ])
}
