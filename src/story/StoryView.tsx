import { useEffect, useState } from 'react'
import { Closing } from '../components/parts'
import { CardView } from './CardView'
import { PageView } from './PageView'
import { StepView } from './StepView'
import type { Story } from './types'

function useWide() {
  const q = '(min-width: 80rem)'
  const [wide, setWide] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}

// 한 장의 내용(멈춘 곳, 바꾼 화면, 결과)을 화면 폭에 맞춰 보여 줍니다(12/23 Rom이 고른 안).
// 휴대폰과 태블릿은 한 장씩 넘기는 카드, 컴퓨터(1280px 이상)는 퀴즈가 단계, 고궁과 카페가 한 페이지입니다.
export function StoryView({ story, wide: layout }: { story: Story; wide: 'step' | 'page' }) {
  const wide = useWide()
  if (wide && layout === 'step')
    return (
      <div className="story" id={story.id}>
        <StepView story={story} />
      </div>
    )
  return (
    <div className="story" id={story.id}>
      <h3 className="story__title">{story.title}</h3>
      {wide ? <PageView story={story} /> : <CardView story={story} />}
      {story.closing && <Closing>{story.closing}</Closing>}
    </div>
  )
}

// 누가 언제 답했는지 한 줄로 보여 주는 표
export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
