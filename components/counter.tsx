'use client'

import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { increment, decrement, incrementByAmount, reset } from '@/lib/slices/counterSlice'
import { Button } from '@/components/ui/button'

export function Counter() {
  const dispatch = useAppDispatch()
  const count = useAppSelector((state) => state.counter.value)

  return (
    <div className="flex flex-col gap-4 p-8 rounded-lg border border-gray-200 bg-gray-50">
      <h2 className="text-2xl font-bold">Redux Counter</h2>
      
      <div className="text-5xl font-bold text-blue-600 text-center py-8">
        {count}
      </div>

      <div className="flex gap-2">
        <Button 
          onClick={() => dispatch(decrement())}
          variant="outline"
          className="flex-1"
        >
          Decrease
        </Button>
        <Button 
          onClick={() => dispatch(increment())}
          variant="default"
          className="flex-1"
        >
          Increase
        </Button>
      </div>

      <div className="flex gap-2">
        <Button 
          onClick={() => dispatch(incrementByAmount(5))}
          variant="secondary"
          className="flex-1"
        >
          +5
        </Button>
        <Button 
          onClick={() => dispatch(reset())}
          variant="outline"
          className="flex-1"
        >
          Reset
        </Button>
      </div>

      <p className="text-sm text-gray-600 mt-4">
        This counter uses Redux state management. Try the buttons to see Redux in action!
      </p>
    </div>
  )
}
