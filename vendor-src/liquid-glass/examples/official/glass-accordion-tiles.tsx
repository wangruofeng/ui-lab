import { t } from '../../locale'
import { Grid } from '../stage'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'

const questions = [
  {
    value: 'hours',
    question: t('每天何时开始和结束封斋？', 'When does the fast begin and end?'),
    answer: t('从黎明晨礼宣礼开始，到日落昏礼宣礼结束。', 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.'),
  },
  {
    value: 'excused',
    question: t('哪些人可以暂不封斋？', 'Who may leave the fast?'),
    answer: t('病人和旅客可以日后补斋。无法封斋的人每天为一位有需要的人提供食物。', 'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.'),
  },
  {
    value: 'fitr',
    question: t('什么是开斋捐？', 'What is zakat al-fitr?'),
    answer: t('在开斋节礼拜前为每位家庭成员施舍，让有需要的人也能过节。', 'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.'),
  },
  {
    value: 'zakat',
    question: t('天课如何计算？', 'How is zakat worked out?'),
    answer: t('达到起征额且持有满一个阴历年的储蓄，按四十分之一计算。', 'One fortieth of the savings above the nisab that have been held for a lunar year.'),
  },
]

// Press a question: its tile steps away from the block, its corners round, and its height springs
// open a little past its size while the answer clears from a blur. Press another and the two
// move together. Behind the tiles, only the Press demo's fine grid on the page's own colour,
// centred on them: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <Grid rows={11} />
      <GlassAccordion variant="tiles" defaultValue={['hours']} className="max-w-md">
        {questions.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.answer}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  )
}
