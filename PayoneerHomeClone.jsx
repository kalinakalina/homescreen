import * as React from 'react'
import { tokens } from './tokens'
import { Icon } from './icons'

const Surface = ({ style, ...rest }) => (
  <div {...rest} style={{ background: '#fff', borderRadius: tokens.radii.lg, border: `1px solid ${tokens.colors.neutrals.line}`, boxShadow: '0 1px 2px rgba(0,0,0,0.06)', ...style }} />
)

const HStack = ({ gap = tokens.spacing.md, align = 'center', justify = 'start', children, style }) => (
  <div style={{ display: 'flex', alignItems: align, justifyContent: justify === 'between' ? 'space-between' : justify === 'around' ? 'space-around' : justify === 'center' ? 'center' : 'flex-start', gap, ...style }}>{children}</div>
)

const VStack = ({ gap = tokens.spacing.sm, children, style }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, ...style }}>{children}</div>
)

const Text = ({ size = 14, weight = 400, color = tokens.colors.neutrals.text, style, children }) => (
  <span style={{ fontFamily: tokens.font.family, fontWeight: weight, fontSize: size, lineHeight: 1.25, color, ...style }}>{children}</span>
)

const Badge = ({ value = 0 }) => (
  <div style={{ position: 'absolute', top: -2, right: -4, minWidth: 16, height: 16, padding: '0 4px', borderRadius: 8, background: tokens.colors.brand.primary, color: tokens.colors.brand.onPrimary, fontFamily: tokens.font.family, fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{value}</div>
)

const Header = () => (
  <HStack justify="between" style={{ padding: 16 }}>
    <HStack gap={10}>
      <div style={{ position: 'relative', width: 28, height: 28, borderRadius: '50%', background: '#fff', border: `2px solid ${tokens.colors.spectrum[0]}` }} />
      <VStack gap={2}>
        <Text size={14} weight={600}>Mabelle Jenkins</Text>
      </VStack>
    </HStack>
    <HStack gap={16} align="center">
      <div style={{ position: 'relative' }}>
        <Icon name="notification" />
        <Badge value={3} />
      </div>
      <div style={{ width: 28, height: 28, borderRadius: 16, border: `2px solid ${tokens.colors.neutrals.text}` }} />
    </HStack>
  </HStack>
)

const BalanceCard = ({ flag, label, amount }) => (
  <Surface style={{ padding: 16 }}>
    <VStack gap={8}>
      <Text size={12} color={tokens.colors.neutrals.subtext}>{label}</Text>
      <HStack gap={8}>
        <Text size={24} weight={600}>{flag}</Text>
        <Text size={22} weight={600}>{amount}</Text>
      </HStack>
    </VStack>
  </Surface>
)

const Row = ({ title, subtitle, amount, amountColor }) => (
  <HStack justify="between" style={{ padding: '12px 0', borderBottom: `1px solid ${tokens.colors.neutrals.line}` }}>
    <VStack>
      <Text weight={600}>{title}</Text>
      {subtitle && <Text size={12} color={tokens.colors.neutrals.subtext}>{subtitle}</Text>}
    </VStack>
    {amount && <Text weight={600} color={amountColor}>{amount}</Text>}
  </HStack>
)

const TabButton = ({ label, icon, active, onClick }) => (
  <button onClick={onClick} style={{ appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: active ? tokens.colors.brand.primary : tokens.colors.neutrals.subtext, fontFamily: tokens.font.family, fontSize: 12, fontWeight: active ? 600 : 500 }}>
    <Icon name={icon} />
    <span>{label}</span>
  </button>
)

const TabBar = ({ value, onChange }) => (
  <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, borderTop: `1px solid ${tokens.colors.neutrals.line}`, background: tokens.colors.neutrals.surface }}>
    <HStack justify="around" style={{ padding: 8 }}>
      {[
        { key: 'home', label: 'Home', icon: 'home' },
        { key: 'activity', label: 'Activity', icon: 'activity' },
        { key: 'actions', label: 'Actions', icon: 'actions' },
        { key: 'cards', label: 'Cards', icon: 'cards' },
      ].map(it => (
        <TabButton key={it.key} label={it.label} icon={it.icon} active={value === it.key} onClick={() => onChange(it.key)} />
      ))}
    </HStack>
  </div>
)

export default function PayoneerHomeClone() {
  const [tab, setTab] = React.useState('home')
  const cards = [
    { flag: '🇺🇸', label: 'USD card XXXX‑1234', amount: '240,000.00 USD' },
    { flag: '🇪🇺', label: 'EUR balance', amount: '55,000.00 EUR' },
    { flag: '🇬🇧', label: 'GBP balance', amount: '250.00 GBP' },
  ]
  const [i, setI] = React.useState(0)

  return (
    <div style={{ fontFamily: tokens.font.family, background: tokens.colors.neutrals.background, minHeight: '100dvh', paddingBottom: 90 }}>
      <Header />

      <div style={{ padding: '0 16px' }}>
        <div>
          <BalanceCard {...cards[i]} />
          <HStack justify="center" gap={6} style={{ marginTop: 10 }}>
            {cards.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Go to card ${idx+1}`} style={{ width: 22, height: 4, borderRadius: 2, border: 'none', cursor: 'pointer', background: i === idx ? tokens.colors.neutrals.text : tokens.colors.neutrals.line }} />
            ))}
          </HStack>
        </div>

        <span style={{ display: 'block', marginTop: 16, color: tokens.colors.neutrals.subtext, fontFamily: tokens.font.family, fontSize: 12 }}>24 Mar 2022</span>
        <Surface style={{ padding: '0 16px' }}>
          <Row title="Timothee Chalamet" subtitle="Completed" amount="500.00 USD" amountColor={tokens.colors.states.success} />
          <Row title="Bank of China" subtitle="Completed" amount="-500.00 USD" amountColor={tokens.colors.neutrals.text} />
        </Surface>

        <span style={{ display: 'block', marginTop: 14, color: tokens.colors.neutrals.subtext, fontFamily: tokens.font.family, fontSize: 12 }}>02 Mar 2022</span>
        <Surface style={{ padding: '0 16px' }}>
          <Row title="HSBC (1234)" subtitle="Completed" amount="-500.00 USD" amountColor={tokens.colors.neutrals.text} />
        </Surface>
      </div>

      <TabBar value={tab} onChange={setTab} />
    </div>
  )
}
