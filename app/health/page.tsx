'use client'

import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ticketmasterAPI } from '@/lib/api/ticketmaster'
import Button from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Navbar from '@/components/ui/Navbar'
import { Activity, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

export default function HealthPage() {
  const [lastChecked, setLastChecked] = useState<Date | null>(null)
  const [userAgent, setUserAgent] = useState<string>('N/A')

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['health-check'],
    queryFn: async () => {
      const apiHealth = await ticketmasterAPI.checkHealth()
      const browserHealth = {
        status: 'healthy' as const,
        message: 'Browser environment is working',
      }
      const storageHealth = checkLocalStorage()
      
      return {
        api: apiHealth,
        browser: browserHealth,
        storage: storageHealth,
        timestamp: new Date().toISOString(),
      }
    },
    staleTime: 0,
    refetchOnMount: true,
  })

  useEffect(() => {
    if (data) {
      setLastChecked(new Date(data.timestamp))
    }
  }, [data])

  useEffect(() => {
    // Set user agent on client side only to avoid hydration mismatch
    setUserAgent(window.navigator.userAgent)
  }, [])

  const checkLocalStorage = () => {
    try {
      const testKey = '__health_check__'
      localStorage.setItem(testKey, 'test')
      localStorage.removeItem(testKey)
      return {
        status: 'healthy' as const,
        message: 'Local storage is accessible',
      }
    } catch (error) {
      return {
        status: 'unhealthy' as const,
        message: 'Local storage is not accessible',
      }
    }
  }

  const handleRefresh = () => {
    refetch()
  }

  const overallStatus = data
    ? data.api.status === 'healthy' && data.browser.status === 'healthy' && data.storage.status === 'healthy'
      ? 'healthy'
      : 'unhealthy'
    : 'unknown'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Navbar 
        title="System Health" 
        icon={<Activity className="text-blue-600" size={32} />}
        showBackButton={true}
        currentPage="health"
      />

      {/* Action Bar */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center py-3">
            <Button onClick={handleRefresh} disabled={isLoading} variant="outline" size="sm">
              <RefreshCw size={18} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              {overallStatus === 'healthy' && (
                <>
                  <CheckCircle className="text-green-500" size={32} />
                  <span className="text-green-700">All Systems Operational</span>
                </>
              )}
              {overallStatus === 'unhealthy' && (
                <>
                  <XCircle className="text-red-500" size={32} />
                  <span className="text-red-700">System Issues Detected</span>
                </>
              )}
              {overallStatus === 'unknown' && (
                <>
                  <Activity className="text-gray-500" size={32} />
                  <span className="text-gray-700">Checking System Status...</span>
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lastChecked && (
              <p className="text-sm text-gray-600">
                Last checked: {lastChecked.toLocaleString()}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Component Status */}
        <div className="space-y-4">
          {/* API Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg">Ticketmaster API</span>
                {data?.api.status === 'healthy' ? (
                  <CheckCircle className="text-green-500" size={24} />
                ) : data?.api.status === 'unhealthy' ? (
                  <XCircle className="text-red-500" size={24} />
                ) : (
                  <Activity className="text-gray-400 animate-pulse" size={24} />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                {isLoading ? 'Checking...' : data?.api.message || 'Unknown status'}
              </p>
              {data?.api.status === 'unhealthy' && (
                <div className="mt-3 p-3 bg-red-50 rounded-md">
                  <p className="text-sm text-red-800">
                    <strong>Troubleshooting:</strong>
                  </p>
                  <ul className="text-sm text-red-700 mt-1 list-disc list-inside">
                    <li>Check if NEXT_PUBLIC_TICKETMASTER_API_KEY is set in .env.local</li>
                    <li>Verify your API key is valid at developer.ticketmaster.com</li>
                    <li>Check your internet connection</li>
                    <li>Ensure you haven't exceeded API rate limits</li>
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Browser Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg">Browser Environment</span>
                {data?.browser.status === 'healthy' ? (
                  <CheckCircle className="text-green-500" size={24} />
                ) : (
                  <XCircle className="text-red-500" size={24} />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                {data?.browser.message || 'Checking...'}
              </p>
            </CardContent>
          </Card>

          {/* Storage Health */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg">Local Storage</span>
                {data?.storage.status === 'healthy' ? (
                  <CheckCircle className="text-green-500" size={24} />
                ) : (
                  <XCircle className="text-red-500" size={24} />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                {data?.storage.message || 'Checking...'}
              </p>
              {data?.storage.status === 'unhealthy' && (
                <div className="mt-3 p-3 bg-red-50 rounded-md">
                  <p className="text-sm text-red-800">
                    Local storage is required for favorites functionality. Please enable cookies and site data.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* System Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Environment</p>
                <p className="font-medium">{process.env.NODE_ENV}</p>
              </div>
              <div>
                <p className="text-gray-600">User Agent</p>
                <p className="font-medium text-xs break-all">
                  {userAgent}
                </p>
              </div>
              <div>
                <p className="text-gray-600">API Configured</p>
                <p className="font-medium">
                  {process.env.NEXT_PUBLIC_TICKETMASTER_API_KEY ? 'Yes' : 'No'}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Timestamp</p>
                <p className="font-medium">
                  {data?.timestamp ? new Date(data.timestamp).toLocaleString() : 'N/A'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">
              Error performing health check: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
