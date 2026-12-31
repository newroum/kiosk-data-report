import { useEffect, useState } from 'react'

// 0에서 target까지 서서히 올라가는 값. run이 켜지면 한 번만 움직입니다.
// 움직임을 줄이도록 설정한 사람에게는 처음부터 target을 보여 줍니다.
// 거의 안 움직이는 첫 0.15초는 건너뛰어 더 빨리 출발합니다(12/28 Rom).
const SKIP = 150

export function useRise(target: number, run: boolean, ms = 2600) {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!run || still) return
    let frame = 0
    let start: number | undefined
    const tick = (now: number) => {
      start ??= now
      const t = Math.min(1, (now - start + SKIP) / ms)
      setValue(t < 1 ? (target * (1 - Math.cos(Math.PI * t))) / 2 : target) // 천천히 시작해 천천히 멈춤
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, still, target, ms])

  return still ? target : value
}
