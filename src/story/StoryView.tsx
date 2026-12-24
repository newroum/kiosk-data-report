import { useEffect, useState } from 'react'
import { Closing } from '../components/parts'
import { CardView } from './CardView'
import type { Compare } from './compare'
import { CompareView } from './CompareView'
import { StepView } from './StepView'
import type { Story } from './types'

export function useWide() {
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

// 1장 퀴즈 결과. 휴대폰과 태블릿은 한 장씩 넘기는 카드, 컴퓨터(1280px 이상)는 단계입니다(12/23 Rom이 고른 안).
export function StoryView({ story }: { story: Story }) {
  const wide = useWide()
  if (wide)
    return (
      <div className="story" id={story.id}>
        <StepView story={story} />
      </div>
    )
  return (
    <div className="story" id={story.id}>
      <h3 className="story__title">{story.title}</h3>
      <CardView story={story} />
      {story.closing && <Closing>{story.closing}</Closing>}
    </div>
  )
}

// 고궁·카페의 개선 전후(12/23 Rom). 휴대폰과 태블릿은 한 장씩 넘기는 카드, 컴퓨터는 전후 숫자를 맨 위에 둔 비교 카드입니다.
export function CompareStory({ story, data }: { story: Story; data: Compare }) {
  const wide = useWide()
  return (
    <div className="story" id={story.id}>
      <h3 className="story__title">{story.title}</h3>
      {wide ? <CompareView data={data} /> : <CardView story={story} />}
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
