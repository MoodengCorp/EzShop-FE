import { Minus, Plus } from 'lucide-react'

// TODO : max는 판매자가 정한 숫자로 수정하면 된다.
export default function QuantityStepper({
    value,
    min = 1,
    max = 10000,
    step = 1,
    onChange,
    disabled = false,
}: {
    value: number
    min?: number
    max?: number
    step?: number
    onChange: (n: number) => void
    disabled?: boolean
}) {
    const clamp = (n: number) => Math.min(max, Math.max(min, isNaN(n) ? min : n))
    const isAtMin = value <= min
    const isAtMax = value >= max
    const dec = () => {
        if (disabled || isAtMin) return
        onChange(clamp(value - step))
    }
    const inc = () => {
        if (disabled || isAtMax) return
        onChange(clamp(value + step))
    }

    return (
        <div
            className={[
                'inline-flex items-center',
                'rounded-full bg-[#eceff3] px-1.5 py-1',
                disabled ? 'opacity-50' : '',
            ].join(' ')}
            role="group"
            aria-label="수량 조절"
        >
            <button
                type="button"
                onClick={dec}
                disabled={disabled || isAtMin}
                className="flex h-7 w-7 items-center justify-center rounded-full text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
                aria-label="수량 감소"
            >
                <Minus className="h-4 w-4" strokeWidth={2} />
            </button>

            <span className=" w-6 text-center font-bold tabular-nums select-none">
                {value}
            </span>

            <button
                type="button"
                onClick={inc}
                disabled={disabled || isAtMax}
                className="flex h-7 w-7 items-center justify-center rounded-full text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
                aria-label="수량 증가"
            >
                <Plus className="h-4 w-4" strokeWidth={2} />
            </button>
        </div>
    )
}
