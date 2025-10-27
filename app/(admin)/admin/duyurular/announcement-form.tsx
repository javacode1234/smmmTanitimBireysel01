'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function AnnouncementForm() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/duyuru', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })
      if (!res.ok) throw new Error('Duyuru eklenemedi')
      setTitle('')
      setContent('')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium mb-1">Başlık</label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Duyuru başlığı" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">İçerik</label>
        <textarea
          className="w-full border rounded-md p-2 text-sm"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Duyuru içeriği"
        />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? 'Kaydediliyor...' : 'Duyuru Ekle'}
      </Button>
    </form>
  )
}