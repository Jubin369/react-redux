import { useAppDispatch, useAppSelector } from '../hooks'
import { increment, decrement, incrementByAmount, reset } from '../slices/counterSlice'
import { Plus, Minus, RotateCcw } from 'lucide-react'

export function Counter() {
  const dispatch = useAppDispatch()
  const count = useAppSelector((state) => state.counter.value)

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-2">Counter App</h1>
        <p className="text-lg text-gray-600">Redux State Management Demo</p>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-12 shadow-xl">
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide mb-4">
            Current Count
          </p>
          <div className="text-7xl font-bold text-indigo-600 mb-8 font-mono">
            {count}
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              onClick={() => dispatch(decrement())}
              className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              <Minus size={20} />
              Decrement
            </button>

            <button
              onClick={() => dispatch(increment())}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              <Plus size={20} />
              Increment
            </button>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              onClick={() => dispatch(incrementByAmount(5))}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              Add 5
            </button>

            <button
              onClick={() => dispatch(incrementByAmount(10))}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              Add 10
            </button>

            <button
              onClick={() => dispatch(reset())}
              className="flex items-center gap-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              <RotateCcw size={20} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-500">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Redux Toolkit</h3>
          <p className="text-gray-600 text-sm">
            Modern approach to Redux with createSlice and automatic immer middleware
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-indigo-500">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Type Safety</h3>
          <p className="text-gray-600 text-sm">
            Custom hooks (useAppDispatch, useAppSelector) for full TypeScript support
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-purple-500">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Easy State</h3>
          <p className="text-gray-600 text-sm">
            Access state anywhere in your app using Redux selectors and dispatch actions
          </p>
        </div>
      </div>
    </div>
  )
}
