import { Anchor } from '@mantine/core'
import type { ReactNode } from 'react'
import classes from './TextLink.module.css'

interface TextLinkProps {
  href: string
  size?: 'md' | 'lg'
  children: ReactNode
}

export function TextLink({ href, size = 'md', children }: TextLinkProps) {
  return (
    <Anchor href={href} size={size} underline="never" className={classes.link}>
      {children}
    </Anchor>
  )
}
