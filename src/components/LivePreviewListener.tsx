'use client'
import { getClientSideURL } from '@/utils/getURL'
import { RefreshRouteOnSave as PayloadLivePreview } from '@payloadcms/live-preview-react'
import * as Sentry from '@sentry/nextjs'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

export const LivePreviewListener: React.FC = () => {
  const router = useRouter()

  useEffect(() => {
    Sentry.setTag('draftMode', true)
    return () => {
      Sentry.setTag('draftMode', false)
    }
  }, [])

  return <PayloadLivePreview refresh={router.refresh} serverURL={getClientSideURL()} />
}
