import { Closing } from '../components/parts'
import { CardView } from './CardView'
import { PageView } from './PageView'
import { StepView } from './StepView'
import type { Story } from './types'
import { useView, useWide } from './view'

// 한 장의 내용(멈춘 곳, 바꾼 화면, 결과)을 고른 보기로 보여 줍니다.
export function StoryView({ story, mix }: { story: Story; mix: 'step' | 'page' }) {
  const view = useView()
  const wide = useWide()
  const shown = view === 'mix' ? (wide ? mix : 'card') : view
  return (
    <div className={`story story--${shown}`} id={story.id}>
      {shown !== 'step' && <h3 className="story__title">{story.title}</h3>}
      {shown === 'card' ? <CardView story={story} /> : shown === 'step' ? <StepView story={story} /> : <PageView story={story} />}
      {/* 컴퓨터의 단계 보기에서는 왼쪽 노란 쪽지에 들어갑니다 */}
      {story.closing && !(shown === 'step' && wide) && <Closing>{story.closing}</Closing>}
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
