import { Grid, TempoPreview } from './stage'
import { t } from '../locale'
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

const pillars = [
  { value: 'shahada', title: t('念功', 'Shahada'), text: t('作证万物非主，唯有真主，穆罕默德是真主的使者。', 'The testimony that there is no god but Allah, and that Muhammad is His messenger.') },
  { value: 'salah', title: t('拜功', 'Salah'), text: t('每天面向克尔白礼拜五次，分别在黎明、正午、下午、日落和夜间。', 'Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba.') },
  { value: 'zakat', title: t('课功', 'Zakat'), text: t('从持有满一年的积蓄中取出四十分之一，分给有需要的人。', 'One fortieth of the savings held for a year, given to those in need.') },
  { value: 'sawm', title: t('斋功', 'Sawm'), text: t('在斋月的每一天，从黎明到日落禁食禁饮。', 'The fast of Ramadan: no food or drink from dawn until sunset, for a month.') },
  { value: 'hajj', title: t('朝功', 'Hajj'), text: t('有能力者一生至少前往麦加朝觐一次。', 'The pilgrimage to Mecca, once in a lifetime for those who are able to make it.') },
]

// Press a pill: it grows into a card with its text while the others make room. The arrows step
// from card to card without closing one; the cross, or Escape, hands the card back to its pill.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the list:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <TempoPreview>
      <GlassAccordion className="flex h-[34rem] max-w-xl items-center gap-4 px-4 sm:gap-6">
        <Grid cols={15} rows={13} />
        <div className="flex flex-col gap-5">
          <GlassAccordionPrevious aria-label={t('上一项', 'Previous pillar')} />
          <GlassAccordionNext aria-label={t('下一项', 'Next pillar')} />
        </div>
        <GlassAccordionList aria-label={t('伊斯兰教五功', 'The five pillars of Islam')}>
          {pillars.map((pillar) => (
            <GlassAccordionItem key={pillar.value} value={pillar.value}>
              <GlassAccordionTrigger>{pillar.title}</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>
                  <span className="font-medium">{pillar.title}.</span> {pillar.text}
                </p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordionList>
        <GlassAccordionClose aria-label={t('关闭', 'Close')} className="absolute end-4 top-4" />
      </GlassAccordion>
    </TempoPreview>
  )
}
