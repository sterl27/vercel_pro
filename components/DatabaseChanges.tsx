'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface DatabaseEvent {
  type: 'INSERT' | 'UPDATE' | 'DELETE'
  table: string
  schema: string
  commit_timestamp: string
  record: any
  old_record?: any
}

export default function DatabaseChanges() {
  const [events, setEvents] = useState<DatabaseEvent[]>([])
  const [listening, setListening] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!listening) return

    // Listen to all changes on messages table
    const messagesChannel = supabase
      .channel('db-changes-messages')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          setEvents((prev) => [
            {
              type: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
              table: 'messages',
              schema: 'public',
              commit_timestamp: payload.commit_timestamp,
              record: payload.new,
              old_record: payload.old,
            },
            ...prev.slice(0, 19), // Keep last 20 events
          ])
        }
      )
      .subscribe()

    // Listen to all changes on user_presence table
    const presenceChannel = supabase
      .channel('db-changes-presence')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_presence',
        },
        (payload) => {
          setEvents((prev) => [
            {
              type: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
              table: 'user_presence',
              schema: 'public',
              commit_timestamp: payload.commit_timestamp,
              record: payload.new,
              old_record: payload.old,
            },
            ...prev.slice(0, 19),
          ])
        }
      )
      .subscribe()

    return () => {
      messagesChannel.unsubscribe()
      presenceChannel.unsubscribe()
    }
  }, [listening, supabase])

  const clearEvents = () => {
    setEvents([])
  }

  const toggleListening = () => {
    setListening(!listening)
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'INSERT':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'UPDATE':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'DELETE':
        return 'bg-red-100 text-red-800 border-red-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Database Changes Monitor</h2>
        <div className="flex gap-2">
          <button
            onClick={toggleListening}
            className={`px-3 py-1 rounded text-sm ${
              listening
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {listening ? 'Stop' : 'Start'} Listening
          </button>
          <button
            onClick={clearEvents}
            className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${listening ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
        <span className="text-sm text-gray-600">
          {listening ? 'Monitoring database changes' : 'Not listening'}
        </span>
      </div>

      <div className="h-96 overflow-y-auto border rounded p-3 bg-gray-50 space-y-2">
        {events.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            {listening ? 'Waiting for database changes...' : 'Start listening to see database changes'}
          </p>
        ) : (
          events.map((event, idx) => (
            <div key={idx} className="bg-white p-3 rounded shadow-sm border-l-4 border-gray-300">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${getEventColor(event.type)}`}>
                    {event.type}
                  </span>
                  <span className="text-sm font-medium">
                    {event.schema}.{event.table}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(event.commit_timestamp).toLocaleTimeString()}
                </span>
              </div>

              <div className="text-xs space-y-1">
                {event.type !== 'DELETE' && event.record && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
                      New Record
                    </summary>
                    <pre className="mt-1 p-2 bg-gray-100 rounded overflow-x-auto text-xs">
                      {JSON.stringify(event.record, null, 2)}
                    </pre>
                  </details>
                )}

                {(event.type === 'UPDATE' || event.type === 'DELETE') && event.old_record && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
                      Old Record
                    </summary>
                    <pre className="mt-1 p-2 bg-gray-100 rounded overflow-x-auto text-xs">
                      {JSON.stringify(event.old_record, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-xs text-gray-500">
        This component listens to INSERT, UPDATE, and DELETE events on the messages and user_presence tables.
      </div>
    </div>
  )
}
