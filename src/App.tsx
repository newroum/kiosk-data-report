import { Chapter0 } from './chapters/Chapter0'
import { Chapter1 } from './chapters/Chapter1'
import { Chapter2 } from './chapters/Chapter2'
import { Chapter3 } from './chapters/Chapter3'
import { Chapter4 } from './chapters/Chapter4'
import { Ending } from './chapters/Ending'
import { Method } from './chapters/Method'
import { DraftBanner, HelpBar } from './components/parts'

export default function App() {
  return (
    <>
      <DraftBanner />
      <main>
        <Chapter0 />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <Chapter4 />
        <Ending />
        <Method />
      </main>
      <HelpBar />
    </>
  )
}
