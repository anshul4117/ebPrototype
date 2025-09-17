"use client"

import { Bus } from "lucide-react"

export function AnimatedBusesBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 opacity-10">
        {/* Horizontal moving buses */}
        <div className="animate-[moveRight_20s_linear_infinite] absolute top-1/4 -left-16">
          <Bus className="h-8 w-8 text-primary rotate-90" />
        </div>
        <div className="animate-[moveRight_25s_linear_infinite] absolute top-1/2 -left-16">
          <Bus className="h-6 w-6 text-primary rotate-90" />
        </div>
        <div className="animate-[moveRight_30s_linear_infinite] absolute top-3/4 -left-16">
          <Bus className="h-10 w-10 text-primary rotate-90" />
        </div>

        {/* Vertical moving buses */}
        <div className="animate-[moveDown_18s_linear_infinite] absolute left-1/4 -top-16">
          <Bus className="h-7 w-7 text-primary" />
        </div>
        <div className="animate-[moveDown_22s_linear_infinite] absolute left-1/2 -top-16">
          <Bus className="h-9 w-9 text-primary" />
        </div>
        <div className="animate-[moveDown_28s_linear_infinite] absolute left-3/4 -top-16">
          <Bus className="h-6 w-6 text-primary" />
        </div>

        {/* Diagonal moving buses */}
        <div className="animate-[moveDiagonal_35s_linear_infinite] absolute -top-16 -left-16">
          <Bus className="h-8 w-8 text-primary rotate-45" />
        </div>
        <div className="animate-[moveDiagonalReverse_32s_linear_infinite] absolute -top-16 right-0">
          <Bus className="h-7 w-7 text-primary -rotate-45" />
        </div>
      </div>

      <style jsx>{`
        @keyframes moveRight {
          from { transform: translateX(-64px); }
          to { transform: translateX(calc(100vw + 64px)); }
        }
        
        @keyframes moveDown {
          from { transform: translateY(-64px); }
          to { transform: translateY(calc(100vh + 64px)); }
        }
        
        @keyframes moveDiagonal {
          from { transform: translate(-64px, -64px); }
          to { transform: translate(calc(100vw + 64px), calc(100vh + 64px)); }
        }
        
        @keyframes moveDiagonalReverse {
          from { transform: translate(64px, -64px); }
          to { transform: translate(calc(-100vw - 64px), calc(100vh + 64px)); }
        }
      `}</style>
    </div>
  )
}
