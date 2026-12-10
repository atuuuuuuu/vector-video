import type { ComponentType } from 'react'
import { Composition } from 'remotion'
import { DURATION as FILM, Film } from './Film'
import { makeSheet } from './Sheet'

const FPS = 30
const SIZES = [
  ['', 1920, 1080],
  ['Square', 1080, 1080],
  ['Vertical', 1080, 1920],
] as const
const SHEETS = [
  ['Sheet', 1920, 1080],
  ['VerticalSheet', 1080, 1920],
] as const

/**
 * Registers one film as Name (16:9), NameSquare (1:1), NameVertical (9:16), plus contact sheets
 * NameSheet and NameVerticalSheet (a still of the film every 15 frames, for review).
 */
function film(id: string, component: ComponentType, frames: number) {
  const Sheet = makeSheet(component, frames)
  return [
    ...SHEETS.map(([suffix, width, height]) => (
      <Composition
        key={id + suffix}
        id={id + suffix}
        component={Sheet}
        defaultProps={{ every: 15 }}
        // The sheet must be as long as the film, or <Sequence>s past frame 0 render nothing.
        durationInFrames={frames}
        fps={FPS}
        width={width}
        height={height}
      />
    )),
    ...SIZES.map(([suffix, width, height]) => (
      <Composition
        key={id + suffix}
        id={id + suffix}
        component={component}
        durationInFrames={frames}
        fps={FPS}
        width={width}
        height={height}
      />
    )),
  ]
}

export function Root() {
  // One line per film: film('Name', Component, DURATION)
  return <>{film('Film', Film, FILM)}</>
}
