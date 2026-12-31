'use strict'

const filters = new Map()
const cards = document.querySelectorAll('.ecosystem-crates .ecosystem-card')

for (const button of document.querySelectorAll('#ecosystem-tags button')) {
    filters.set(button.dataset.ecosystemTag, button)
    button.addEventListener('click', () => {
        button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true')
        updateCrates()
    })
}

// A card can add a filter. Some labels have no corresponding filter page.
for (const label of document.querySelectorAll('.ecosystem-card .ecosystem-tags li')) {
    const tag = label.textContent.trim()
    const filter = filters.get(tag)
    if (!filter) continue

    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = tag
    button.setAttribute('aria-label', 'Include crates tagged ' + tag)
    button.addEventListener('click', () => {
        filter.setAttribute('aria-pressed', 'true')
        updateCrates()
    })
    label.replaceChildren(button)
}

document.getElementById('clear-tags').addEventListener('click', () => {
    for (const button of filters.values()) {
        button.setAttribute('aria-pressed', 'false')
    }
    updateCrates()
})

function updateCrates() {
    const selected = new Set()
    for (const [tag, button] of filters) {
        if (button.getAttribute('aria-pressed') === 'true') selected.add(tag)
    }

    let count = 0
    for (const card of cards) {
        const tags = card.dataset.tags.split(',')
        const show = !selected.size || tags.some(tag => selected.has(tag.trim()))
        card.classList.toggle('hidden', !show)
        if (show) count++
    }
    document.getElementById('crate-count').textContent = count + ' of ' + cards.length + ' crates shown.'
}

document.getElementById('ecosystem-filters').hidden = false
updateCrates()
