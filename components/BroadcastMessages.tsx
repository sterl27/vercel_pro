'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimeChannel } from '@supabase/supabase-js'

interface BroadcastMessage {
  type: string
  payload: any
  timestamp: number
}

export default function BroadcastMessages({ channelName }: { channelName: string }) {
  const [messages, setMessages] = useState<BroadcastMessage[]>([])
  const [message, setMessage] = useState('')
  const [channel, setChannel] = useState<RealtimeChannel | null>(null)
  const supabase = createClient()

  useEffect(() => {
    // Subscribe to broadcast channel
    const broadcastChannel = supabase
      .channel(channelName)
      .on('broadcast', { event: 'message' }, (payload) => {
        setMessages((prev) => [
          ...prev,
          {
            type: payload.type,
            payload: payload.payload,
            timestamp: Date.now(),
          },
        ])
      })
      .subscribe()

    setChannel(broadcastChannel)

    return () => {
      broadcastChannel.unsubscribe()
    }
  }, [channelName, supabase])

  const sendBroadcast = async () => {
    if (!message.trim() || !channel) return

    await channel.send({
      type: 'broadcast',
      event: 'message',
      payload: { text: message, sender: 'You' },
    })

    setMessage('')
  }

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <h2 className="text-xl font-bold">Broadcast Messages</h2>
      <p className="text-sm text-gray-600">
        Channel: <code className="bg-gray-100 px-2 py-1 rounded">{channelName}</code>
      </p>

      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendBroadcast()}
            placeholder="Type a message to broadcast..."
            className="flex-1 px-3 py-2 border rounded"
          />
          <button
            onClick={sendBroadcast}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Send
          </button>
        </div>

        <div className="h-64 overflow-y-auto border rounded p-3 bg-gray-50 space-y-2">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No broadcasts yet</p>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className="bg-white p-2 rounded shadow-sm">
                <div className="flex justify-between items-start">
                  <span className="font-medium">{msg.payload.sender}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm mt-1">{msg.payload.text}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Broadcast messages are ephemeral and only visible to connected clients. They are not stored in the database.
      </div>
    </div>
  )
}
