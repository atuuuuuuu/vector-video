/**
 * Example film. Copy this file per product, rename the component, and replace the scenes.
 * Every on-screen claim must come from the product's README or site.
 */
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import { useCurrentFrame } from 'remotion'
import {
  Backdrop,
  Card,
  Chip,
  Counter,
  EndCard,
  enter,
  Keycap,
  Pin,
  type SceneList,
  Scene,
  Sub,
  type Theme,
  ThemeProvider,
  Timeline,
  total,
  useLayout,
  useU,
  Words,
} from './kit'

// Take these from the product: CSS variables, logo, app icon, README badges.
const theme: Theme = {
  bg: '#f5f6f8',
  bg2: '#ffffff',
  surface: '#ffffff',
  sunk: '#eceef2',
  fg: '#151821',
  // ink: text on cards. Set it when cards are light and fg is light (dark themes).
  muted: '#5a6172',
  line: '#dde1e8',
  accent: '#2f6bff',
  accentSoft: '#e3ebff',
  warm: '#ff7a45',
  display: '"Inter Variable", sans-serif',
  sans: '"Inter Variable", sans-serif',
  mono: '"JetBrains Mono Variable", monospace',
}

/* Scene 1: the promise, two short lines. */
function Hello({ len }: { len: number }) {
  return (
    <Scene len={len}>
      <Words text="Your notes." size={160} />
      <Words text="Instantly searchable." size={160} accent={[0]} at={22} color={theme.muted} />
    </Scene>
  )
}

/* Scene 2: the product doing its one thing. Draw the UI from shapes, never screenshots. */
function Demo({ len }: { len: number }) {
  const f = useCurrentFrame()
  const u = useU()
  const rows = ['Groceries', 'Trip to Ulaanbaatar', 'Book ideas', 'Meeting, Tuesday']
  const typed = 'trip'.slice(0, Math.max(0, Math.floor((f - 30) / 6)))
  return (
    <Scene len={len}>
      <Card style={{ ...enter(f, 4), width: 900 * u, padding: 36 * u }}>
        <div
          style={{
            fontFamily: theme.mono,
            fontSize: 40 * u,
            padding: `${18 * u}px ${24 * u}px`,
            borderRadius: 16 * u,
            background: theme.sunk,
            color: theme.fg,
          }}
        >
          {typed}
          <span style={{ opacity: Math.floor(f / 15) % 2 ? 0 : 1, color: theme.accent }}>|</span>
        </div>
        {rows.map((r, i) => {
          const hit = typed.length > 1 && r.toLowerCase().includes(typed)
          const gone = typed.length > 1 && !hit
          return (
            <div
              key={r}
              style={{
                ...enter(f, 10 + i * 4),
                opacity: gone ? 0.25 : 1,
                fontFamily: theme.sans,
                fontSize: 38 * u,
                fontWeight: hit ? 650 : 450,
                color: hit ? theme.accent : theme.fg,
                padding: `${20 * u}px ${8 * u}px`,
                borderTop: `1px solid ${theme.line}`,
              }}
            >
              {r}
            </div>
          )
        })}
      </Card>
      <Pin edge="bottom" offset={70} tallOffset={220}>
        <div style={{ display: 'flex', gap: 16 * u }}>
          <Keycap at={20} press={50} release={58} w={110} label="⌘" />
          <Keycap at={24} press={50} release={58} w={110} label="K" />
        </div>
      </Pin>
    </Scene>
  )
}

/* Scene 3: one number that counts up. */
function Stat({ len }: { len: number }) {
  const u = useU()
  const tall = useLayout() === 'tall'
  return (
    <Scene len={len} gap={20 * u}>
      <div
        style={{
          fontFamily: theme.display,
          fontWeight: 700,
          fontSize: (tall ? 200 : 240) * u,
          color: theme.accent,
          letterSpacing: -8 * u,
        }}
      >
        <Counter to={12000} a={6} b={50} />
      </div>
      <Sub at={20} size={48}>
        notes searched in under a second
      </Sub>
    </Scene>
  )
}

/* Scene 4: three short facts as chips. */
function Facts({ len }: { len: number }) {
  const u = useU()
  return (
    <Scene len={len} gap={44 * u}>
      <Words text="Private. Fast. Free." size={120} accent={[0, 1, 2]} step={10} />
      <div style={{ display: 'flex', gap: 16 * u, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Chip at={36}>Works offline</Chip>
        <Chip at={42}>No account</Chip>
        <Chip at={48} active>
          Open source
        </Chip>
      </div>
    </Scene>
  )
}

function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="1" y="1" width="22" height="22" rx="6" fill={theme.accent} />
      <path d="M7 8h10M7 12h10M7 16h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function End({ len }: { len: number }) {
  const u = useU()
  return (
    <Scene len={len}>
      <EndCard
        logo={<Logo size={200 * u} />}
        name="Notely"
        line="Free and open source."
        url="github.com/you/notely"
      />
    </Scene>
  )
}

const SCENES: SceneList = [
  [75, <Hello len={75} />],
  [150, <Demo len={150} />],
  [90, <Stat len={90} />],
  [100, <Facts len={100} />],
  [105, <End len={105} />],
]
export const DURATION = total(SCENES)

export function Film() {
  return (
    <ThemeProvider value={theme}>
      <Backdrop />
      <Timeline scenes={SCENES} />
    </ThemeProvider>
  )
}
