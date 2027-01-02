/**
 * What the specs and the support file both need. It registers nothing, so a
 * spec can import it without running the support file a second time.
 */

/** The keys the app saves a plan under. They match `KEYS` in src/lib/storage.ts. */
export const STORE = {
  settings: 'wa_settings_v2',
  habits: 'wa_habits_v2',
  log: 'wa_log',
  history: 'wa_history',
  fired: 'wa_reminders_fired',
  visits: 'wa_visits',
  workout: 'wa_workout',
  workoutPlanId: 'wa_workout_plan_id',
} as const

export const HABITS = ['Read 10 pages', 'Walk 30 minutes', 'In bed by 11']

export interface SeedPlan {
  start: string
  end: string
  plan?: 'year' | 'partial' | 'winter'
  /** Weekday numbers, 0 is Sunday. Every day when left out. */
  activeDays?: number[]
  habits?: string[]
  /** Reminder times as 'HH:MM'. Both off when left out. */
  reminders?: { morning: string | null; evening: string | null }
}

/**
 * The test build loads no analytics, so nothing is there to receive an event.
 * This puts a stand-in where Clarity would be and keeps the name of every
 * event the app sends. Call it before `cy.visit`.
 */
export function recordEvents(): string[] {
  const sent: string[] = []
  cy.on('window:before:load', win => {
    const page = win as Window & { clarity?: (kind: string, name: string) => void }
    page.clarity = (kind, name) => { if (kind === 'event') sent.push(name) }
  })
  return sent
}
