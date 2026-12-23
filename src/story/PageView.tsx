import { Bubble } from '../components/parts'
import { Crop, DotSet, Phone, ResultText, Subs } from './pieces'
import type { InsightCard, ResultCard, ScreenCard, Story, Topic } from './types'
import { useWide } from './view'

const isScreen = (kind: 'before' | 'after') => (c: Topic['cards'][number]): c is ScreenCard => c.kind === kind
const isResult = (c: Topic['cards'][number]): c is ResultCard => c.kind === 'result'
const isInsight = (c: Topic['cards'][number]): c is InsightCard => c.kind === 'insight'

// 같은 화면을 쓰는 카드끼리 묶습니다.
const byShot = (cards: ScreenCard[]) => {
  const m = new Map<string, ScreenCard[]>()
  cards.forEach((c) => m.set(c.shot.src, [...(m.get(c.shot.src) ?? []), c]))
  return [...m.values()]
}

function Spread({ topic, num, wide }: { topic: Topic; num: number; wide: boolean }) {
  const before = topic.cards.filter(isScreen('before'))
  const after = topic.cards.filter(isScreen('after'))
  const results = topic.cards.filter(isResult)
  const shots = [...byShot(before), ...byShot(after)]
  const methods = after.flatMap((c) => (c.method ? [c.method] : []))
  return (
    <article className={`spread ${num % 2 ? '' : 'spread--flip'} ${shots.length > 2 ? 'spread--three' : ''}`}>
      <div className="spread__text">
        <p className="spread__chip">
          개선 {num}. {topic.title}
        </p>
        <h4>{topic.head}</h4>
        {methods.map((m) => (
          <p key={m} className="smethod">
            {m}
          </p>
        ))}
        <div className="spread__why">
          {before.map((c, i) => (c.says ? <Bubble key={i} kind="reader">{c.says}</Bubble> : null))}
          {shots.length < 3 && before.map((c, i) => <Subs key={i} items={c.sub} />)}
          <Subs items={topic.more} />
        </div>
      </div>
      <div className="spread__shots">
        {wide
          ? shots.map((g) => <Phone key={g[0].kind + g[0].shot.src} cards={g} />)
          : [...before, ...after].map((c, i) => (
              <figure key={i} className={`spread__crop spread__crop--${c.kind}`}>
                <figcaption>{c.kind === 'before' ? '개선 전' : '개선 후'}</figcaption>
                <Crop card={c} />
              </figure>
            ))}
      </div>
      <div className="spread__data">
        <div>
          <h5>개선 전 화면에서 확인한 것</h5>
          {before.map((c, i) => (
            <div key={i} className="spread__fact">
              {c.dots && <DotSet dots={[c.dots]} />}
              <p className="sline">{c.line}</p>
              {/* 화면이 셋이면 위쪽 글 칸이 좁으므로 설명을 여기에 둡니다 */}
              {shots.length > 2 && <Subs items={c.sub} />}
            </div>
          ))}
        </div>
        <div>
          <h5>개선 후 설문 결과</h5>
          {results.map((c, i) => (
            <div key={i} className="spread__fact">
              <DotSet dots={c.dots} />
              <ResultText card={c} />
            </div>
          ))}
          {topic.noResult && <p className="ssub">{topic.noResult}</p>}
        </div>
      </div>
    </article>
  )
}

// 안 3. 한 페이지를 아래로 읽습니다. 주제마다 큰 판 하나를 쓰고, 글과 화면의 자리를 번갈아 바꿉니다.
export function PageView({ story }: { story: Story }) {
  const wide = useWide()
  const spreads = story.topics.filter((t) => t.head)
  const stats = story.topics.filter((t) => !t.head && t.cards.some(isResult))
  const insights = story.topics.flatMap((t) => t.cards.filter(isInsight))
  return (
    <div className="page">
      {spreads.map((t, i) => (
        <Spread key={t.title} topic={t} num={i + 1} wide={wide} />
      ))}
      {stats.length > 0 && (
        <div className="page__stats">
          {stats.flatMap((t) =>
            t.cards.filter(isResult).map((c, i) => (
              <article key={t.title + i} className="stat">
                <h4>{t.title}</h4>
                <DotSet dots={c.dots} />
                <div>
                  <ResultText card={c} />
                </div>
              </article>
            )),
          )}
        </div>
      )}
      {insights.length > 0 && (
        <div className="page__insights">
          <h3>퀴즈를 풀며 화면을 어떻게 바꿔야 할지 알게 됐습니다</h3>
          <ol className="insights">
            {insights.map((c, i) => (
              <li key={c.title}>
                <h4>
                  <b>{'①②③'[i]}</b>
                  <span>{c.title}</span>
                </h4>
                <p>{c.why}</p>
                <div className="insights__fix">
                  <p className="method-tag">{c.method}</p>
                  <p>{c.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
