'use client'

import { toast } from '@payloadcms/ui'
import React, { useState } from 'react'

import './index.scss'

type Status = 'idle' | 'loading' | 'done'

export const SeedButton: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle')

  const handleClick = async () => {
    if (status === 'loading') return
    if (!window.confirm('همه‌ی محتوای فعلی پاک و محتوای نمونه جایگزین می‌شود. ادامه می‌دهید؟'))
      return

    setStatus('loading')
    const request = fetch('/next/seed', { method: 'POST', credentials: 'include' }).then(
      (response) => {
        if (!response.ok) throw new Error(`Seed failed with status ${response.status}`)
      },
    )

    toast.promise(request, {
      loading: 'در حال ساخت محتوای نمونه… (چند دقیقه طول می‌کشد)',
      success: 'محتوای نمونه ساخته شد.',
      error: 'ساخت محتوای نمونه با خطا روبه‌رو شد. لاگ سرور را ببینید.',
    })

    try {
      await request
      setStatus('done')
    } catch {
      setStatus('idle')
    }
  }

  return (
    <button
      className="seed-button"
      disabled={status === 'loading'}
      onClick={handleClick}
      type="button"
    >
      {status === 'loading'
        ? 'در حال ساخت…'
        : status === 'done'
          ? 'ساخته شد ✓'
          : 'ساخت محتوای نمونه'}
    </button>
  )
}
