'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimeChannel } from '@supabase/supabase-js'

interface Message {
  id: string
  created_at: string
  content: string
  username: string
  channel_id: string
}

export default function ChatMessages({
  channelId,
  userId,
  username
}: {
  channelId: string
  userId: string
  username: string
}) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [channel, setChannel] = useState<RealtimeChannel | null>(null)
  const supabase = createClient()

  useEffect(() => {
    // Fetch existing messages
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('channel_id', channelId)
        .order('created_at', { ascending: true })

      if (error) {
        console.error('Error fetching messages:', error)
      } else {
        setMessages(data || [])
      }
      setLoading(false)
    }

    fetchMessages()

    // Subscribe to new messages
    const messageChannel = supabase
      .channel(`messages:${channelId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `channel_id=eq.${channelId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message])
        }
      )
      .subscribe()

    setChannel(messageChannel)

    return () => {
      messageChannel.unsubscribe()
    }
  }, [channelId, supabase])

  const sendMessage = async () => {
    if (!newMessage.trim()) return

    const { error } = await supabase.from('messages').insert({
      content: newMessage,
      channel_id: channelId,
      user_id: userId,
      username: username,
    })

    if (error) {
      console.error('Error sending message:', error)
    } else {
      setNewMessage('')
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading messages...</div>
  }

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <h2 className="text-xl font-bold">Chat Messages (Database-backed)</h2>
      <p className="text-sm text-gray-600">
        Channel: <code className="bg-gray-100 px-2 py-1 rounded">{channelId}</code>
      </p>

      <div className="space-y-2">
        <div className="h-64 overflow-y-auto border rounded p-3 bg-gray-50 space-y-2">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No messages yet</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2 rounded shadow-sm ${
                  msg.username === username ? 'bg-blue-100 ml-8' : 'bg-white mr-8'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="font-medium text-sm">{msg.username}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(msg.created_at).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm mt-1">{msg.content}</p>
              </div>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 border rounded"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Send
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Messages are stored in the database and synced in realtime using postgres_changes subscriptions.
      </div>
    </div>
  )
}
