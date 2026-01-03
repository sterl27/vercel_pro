'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimeChannel } from '@supabase/supabase-js'

interface PresenceState {
  [key: string]: {
    username: string
    online_at: string
  }[]
}

export default function PresenceTracking({
  channelName,
  userId,
  username,
}: {
  channelName: string
  userId: string
  username: string
}) {
  const [presenceState, setPresenceState] = useState<PresenceState>({})
  const [channel, setChannel] = useState<RealtimeChannel | null>(null)
  const supabase = createClient()

  useEffect(() => {
    // Subscribe to presence channel
    const presenceChannel = supabase.channel(channelName, {
      config: {
        presence: {
          key: userId,
        },
      },
    })

    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState()
        setPresenceState(state as any)
      })
      .on('presence', { event: 'join' }, ({ key, newPresences }) => {
        console.log('User joined:', key, newPresences)
      })
      .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
        console.log('User left:', key, leftPresences)
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await presenceChannel.track({
            username,
            online_at: new Date().toISOString(),
          })
        }
      })

    setChannel(presenceChannel)

    // Also update database presence
    const updateDatabasePresence = async () => {
      await supabase.from('user_presence').upsert({
        user_id: userId,
        username,
        online_at: new Date().toISOString(),
        status: 'online',
      })
    }

    updateDatabasePresence()
    const interval = setInterval(updateDatabasePresence, 30000) // Update every 30 seconds

    return () => {
      clearInterval(interval)
      presenceChannel.unsubscribe()
      // Remove from database
      supabase.from('user_presence').delete().eq('user_id', userId).then()
    }
  }, [channelName, userId, username, supabase])

  const onlineUsers = Object.entries(presenceState).flatMap(([key, presences]) =>
    presences.map((presence) => ({
      id: key,
      ...presence,
    }))
  )

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <h2 className="text-xl font-bold">Presence Tracking</h2>
      <p className="text-sm text-gray-600">
        Channel: <code className="bg-gray-100 px-2 py-1 rounded">{channelName}</code>
      </p>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="font-medium">Online Users ({onlineUsers.length})</span>
        </div>

        <div className="border rounded p-3 bg-gray-50">
          {onlineUsers.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No users online</p>
          ) : (
            <div className="space-y-2">
              {onlineUsers.map((user, idx) => (
                <div
                  key={`${user.id}-${idx}`}
                  className="flex items-center justify-between bg-white p-2 rounded shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{user.username}</div>
                      <div className="text-xs text-gray-400">
                        {user.id === userId && '(You)'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-500">Online</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Presence is tracked in realtime. Users appear when they join and disappear when they leave.
      </div>
    </div>
  )
}
