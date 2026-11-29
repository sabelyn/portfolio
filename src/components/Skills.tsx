import { Text, TextInput, Title, UnstyledButton } from '@mantine/core'
import { useDebouncedValue } from '@mantine/hooks'
import { useRef, useState } from 'react'
import { emptyFilters, filterSkills, groupSkills, usedCategories, usedLevels } from '../filterSkills.ts'
import { skills } from '../skills.ts'
import { FilterGroup } from './FilterGroup.tsx'
import { Section } from './Section.tsx'
import classes from './Skills.module.css'

const categories = usedCategories(skills)
const levels = usedLevels(skills)

const describeCount = (shown: number) => {
  if (shown === 0) {
    return 'No skills match these filters.'
  }
  return shown === skills.length
    ? `Showing all ${shown} skills.`
    : `Showing ${shown} of ${skills.length} skills.`
}

export function Skills() {
  const [filters, setFilters] = useState(emptyFilters)
  const searchRef = useRef<HTMLInputElement>(null)

  const { search, category, level } = filters
  const shown = filterSkills(skills, filters)
  const groups = groupSkills(shown, category)
  const isFiltered = search.trim() !== '' || category !== null || level !== null
  const [status] = useDebouncedValue(describeCount(shown.length), 500)

  const clear = () => {
    setFilters(emptyFilters)
    searchRef.current?.focus()
  }

  return (
    <Section id="skills" title="Skills">
      <form
        role="search"
        aria-label="Skills"
        className={classes.filters}
        onSubmit={(event) => event.preventDefault()}
      >
        <TextInput
          ref={searchRef}
          type="search"
          label="Search skills"
          autoComplete="off"
          value={search}
          onChange={(event) => setFilters({ ...filters, search: event.currentTarget.value })}
          classNames={{ label: classes.label, input: classes.input }}
        />
        <FilterGroup
          legend="Category"
          allLabel="All"
          options={categories}
          value={category}
          onChange={(value) => setFilters({ ...filters, category: value })}
        />
        <FilterGroup
          legend="Experience"
          allLabel="Any"
          options={levels}
          value={level}
          onChange={(value) => setFilters({ ...filters, level: value })}
        />
      </form>

      <div className={classes.summary}>
        <Text role="status" c="dimmed">
          {status}
        </Text>
        {isFiltered && (
          <UnstyledButton className={classes.clear} onClick={clear}>
            Clear filters
          </UnstyledButton>
        )}
      </div>

      <div className={classes.results}>
        {groups.map((group) => (
          <div key={group.category} className={classes.group}>
            <Title order={3} className={classes.category}>
              {group.category}
            </Title>
            <ul className={classes.list} role="list">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  {skill.name}
                  <span className={classes.level}>, {skill.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
