import { Title } from '@mantine/core'
import type { ReactNode } from 'react'
import classes from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={classes.section}>
      <Title order={2} id={headingId}>
        {title}
      </Title>
      <div className={classes.body}>{children}</div>
    </section>
  )
}
