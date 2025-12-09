import { useState, useEffect } from 'react'
import { OnairosButton } from 'onairos'
import './index.css'

function App() {
  const [debugInfo, setDebugInfo] = useState<string>('Loading...');

  useEffect(() => {
    // Log OnairosButton loaded
    console.log('OnairosButton loaded:', typeof OnairosButton);
    setDebugInfo('OnairosButton: ' + typeof OnairosButton);
  }, []);

  const handleOnairosComplete = (data: any, error?: Error) => {
    if (error) {
      console.error('Onairos Error:', error);
      alert('Error: ' + error.message);
    } else {
      console.log('Onairos Data:', data);
      // Removed alert as per request
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">Capacitor Mobile Test</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="font-semibold text-gray-700 mb-2">Environment</h2>
            <p className="text-sm text-gray-600">Platform: <span className="font-mono text-purple-600">iOS/Web</span></p>
            <p className="text-sm text-gray-600">Tailwind: <span className="font-mono text-green-600">Active</span></p>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="font-semibold text-gray-700 mb-2">Onairos Integration</h2>
            <div className="mb-4 flex justify-center">
              <OnairosButton 
                requestData={{ test: true }}
                webpageName="Mobile Test App"
                onComplete={handleOnairosComplete}
                textLayout="below"
                buttonType="pill"
              />
            </div>
            <pre className="text-xs bg-gray-900 text-green-400 p-2 rounded overflow-auto max-h-40">
              {debugInfo}
            </pre>
          </div>

          <button 
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors active:bg-blue-700"
            onClick={() => alert('Interaction working!')}
          >
            Test Local Interaction
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
