import { Counter } from '@/components/counter'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            React + Redux
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            A basic starter template demonstrating Redux state management
          </p>
          <p className="text-gray-500">
            Built with Next.js, React, and Redux Toolkit
          </p>
        </div>

        {/* Counter Component */}
        <div className="max-w-md mx-auto mb-12">
          <Counter />
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Redux Toolkit
            </h3>
            <p className="text-gray-600">
              Simplified Redux setup with slices and createSlice for easier state management.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Custom Hooks
            </h3>
            <p className="text-gray-600">
              Type-safe useAppDispatch and useAppSelector hooks for better TypeScript support.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Best Practices
            </h3>
            <p className="text-gray-600">
              Follows Redux best practices with proper action creators and reducers.
            </p>
          </div>
        </div>

        {/* Code Section */}
        <div className="max-w-2xl mx-auto bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">1. Redux Store</h3>
              <p className="text-sm">
                The Redux store is configured in <code className="bg-gray-100 px-2 py-1 rounded">lib/store.ts</code> using Redux Toolkit.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">2. Slices</h3>
              <p className="text-sm">
                Redux slices are defined in <code className="bg-gray-100 px-2 py-1 rounded">lib/slices/counterSlice.ts</code> with reducers and actions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">3. Custom Hooks</h3>
              <p className="text-sm">
                Type-safe hooks are available in <code className="bg-gray-100 px-2 py-1 rounded">lib/hooks.ts</code> for easy dispatch and state access.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">4. Provider Setup</h3>
              <p className="text-sm">
                The Redux Provider wraps your app in <code className="bg-gray-100 px-2 py-1 rounded">app/providers.tsx</code> to make store accessible everywhere.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p>Ready to build? Start by exploring the Redux store and slices!</p>
        </div>
      </div>
    </main>
  )
}
