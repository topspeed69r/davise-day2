'use client'
import { useState } from 'react'
import { CMultiSelect } from '@coreui/react-pro'

const vegetarianOptions = Array.from({ length: 14 }, (_, i) => ({
  value: i,
  label: `Veg Item ${i + 1}`,
}))

export const Stage3 = () => {
  const [selectedBreakfast, setSelectedBreakfast] = useState([])
  const [selectedLunch, setSelectedLunch] = useState([])
  const [selectedSnacks, setSelectedSnacks] = useState([])
  const [selectedDinner, setSelectedDinner] = useState([])

  const validateSelection = (meal) => {
    return meal.length === 7
  }

  const renderMealSelect = (label, selected, setSelected) => {
    const missingCount = 7 - selected.length
    const isValid = validateSelection(selected)

    return (
      <div style={{ marginBottom: '2rem' }}>
        <h4>{label}</h4>
        <CMultiSelect
          options={vegetarianOptions}
          label={label}
          text={`Select exactly 7 items for ${label}`}
          search="global"
          value={selected}
          onChange={(e) => setSelected(e)}
        />
        {!isValid && (
          <p style={{ color: 'red', marginTop: '0.5rem' }}>
            {`Please select ${missingCount} more item${missingCount > 1 ? 's' : ''}.`}
          </p>
        )}
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem' }}>
      {renderMealSelect('Breakfast', selectedBreakfast, setSelectedBreakfast)}
      {renderMealSelect('Lunch', selectedLunch, setSelectedLunch)}
      {renderMealSelect('Snacks', selectedSnacks, setSelectedSnacks)}
      {renderMealSelect('Dinner', selectedDinner, setSelectedDinner)}
    </div>
  )
}
export default Stage3;