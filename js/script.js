// =========================================
// 01. DOM ELEMENTS
// =========================================

const taskInput = document.getElementById('task-input')
const taskList = document.getElementById('task-list')

const allTab = document.getElementById('all')
const pendingTab = document.getElementById('pending')
const completedTab = document.getElementById('completed')

const clearAllBtn = document.getElementById('clearAll')

const taskCount = document.getElementById('taskCount')
const visibleCount = document.getElementById('visibleCount')

const emptyState = document.getElementById('emptyState')
const emptyTitle = document.getElementById('emptyTitle')
const emptyDescription = document.getElementById('emptyDescription')

// =========================================
// 02. APPLICATION STATE
// =========================================

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'))

    if (!Array.isArray(savedTasks)) return []

    return savedTasks.filter(task => task && typeof task.text === 'string' && typeof task.done === 'boolean')
  } catch (error) {
    console.warn('Could not load saved tasks:', error)
    return []
  }
}

let tasks = loadTasks()
let currentFilter = 'all'

// =========================================
// 03. STORAGE
// =========================================

function saveTasks() {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  } catch (error) {
    console.warn('Could not save tasks:', error)
  }
}

// =========================================
// 04. ADD TASK
// =========================================

function addTask() {
  const text = taskInput.value.trim()

  if (!text) {
    taskInput.focus()

    taskInput.closest('.todo-input').classList.add('input-error')
    taskInput.setAttribute('aria-invalid', 'true')

    return
  }

  tasks.push({
    text: text,
    done: false,
  })

  taskInput.value = ''

  taskInput.removeAttribute('aria-invalid')
  taskInput.closest('.todo-input').classList.remove('input-error')

  currentFilter = 'all'
  setActive(allTab)

  renderTasks(currentFilter)
  taskInput.focus()
}

taskInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault()
    addTask()
  }

  if (event.key === 'Escape') {
    taskInput.value = ''

    taskInput.removeAttribute('aria-invalid')
    taskInput.closest('.todo-input').classList.remove('input-error')

    closeMenus()
  }
})

taskInput.addEventListener('input', () => {
  taskInput.removeAttribute('aria-invalid')
  taskInput.closest('.todo-input').classList.remove('input-error')
})

// =========================================
// 05. RENDER TASKS
// =========================================

function renderTasks(filter = 'all') {
  taskList.replaceChildren()

  const filteredTasks = tasks
    .map((task, index) => ({ ...task, index }))
    .filter(task => {
      if (filter === 'pending') return !task.done
      if (filter === 'completed') return task.done

      return true
    })

  filteredTasks.forEach(task => {
    const li = document.createElement('li')

    li.className = task.done ? 'completed' : ''
    li.dataset.index = task.index

    // Task label

    const label = document.createElement('label')

    const checkbox = document.createElement('input')

    checkbox.type = 'checkbox'
    checkbox.checked = task.done
    checkbox.setAttribute('aria-label', `Mark ${task.text} as ${task.done ? 'pending' : 'completed'}`)

    const text = document.createElement('span')

    // textContent prevents HTML injection.
    text.textContent = task.text

    label.append(checkbox, text)

    // Task menu

    const menu = document.createElement('div')
    menu.className = 'menu'

    const menuTrigger = document.createElement('button')

    menuTrigger.type = 'button'
    menuTrigger.className = 'menu-trigger'
    menuTrigger.textContent = '···'
    menuTrigger.setAttribute('aria-label', `Options for ${task.text}`)
    menuTrigger.setAttribute('aria-expanded', 'false')

    const menuContent = document.createElement('div')

    menuContent.className = 'menu-content'
    menuContent.setAttribute('role', 'menu')

    // Edit action

    const editOption = document.createElement('div')

    editOption.setAttribute('role', 'menuitem')
    editOption.setAttribute('tabindex', '0')
    editOption.dataset.action = 'edit'
    editOption.textContent = '✎  Edit'

    // Delete action

    const deleteOption = document.createElement('div')

    deleteOption.setAttribute('role', 'menuitem')
    deleteOption.setAttribute('tabindex', '0')
    deleteOption.dataset.action = 'delete'
    deleteOption.textContent = '×  Delete'

    menuContent.append(editOption, deleteOption)
    menu.append(menuTrigger, menuContent)

    li.append(label, menu)
    taskList.appendChild(li)
  })

  updateSummary(filteredTasks.length)
  updateEmptyState(filteredTasks.length)

  clearAllBtn.disabled = tasks.length === 0

  saveTasks()
}

// =========================================
// 06. SUMMARY & EMPTY STATE
// =========================================

function updateSummary(visible) {
  const remaining = tasks.filter(task => !task.done).length

  taskCount.textContent = remaining

  visibleCount.textContent = `${visible} ${visible === 1 ? 'ITEM' : 'ITEMS'}`
}

function updateEmptyState(visible) {
  if (visible > 0) {
    emptyState.hidden = true
    return
  }

  emptyState.hidden = false

  if (tasks.length === 0) {
    emptyTitle.textContent = 'Nothing here yet'
    emptyDescription.textContent = 'Add a task above to get started.'
  } else if (currentFilter === 'pending') {
    emptyTitle.textContent = 'All caught up!'
    emptyDescription.textContent = 'You have no pending tasks.'
  } else if (currentFilter === 'completed') {
    emptyTitle.textContent = 'No completed tasks'
    emptyDescription.textContent = 'Finished tasks will appear here.'
  }
}

// =========================================
// 07. COMPLETE TASK
// =========================================

function toggleDone(index) {
  if (!tasks[index]) return

  tasks[index].done = !tasks[index].done

  renderTasks(currentFilter)
}

// =========================================
// 08. EDIT TASK
// =========================================

function editTask(index) {
  if (!tasks[index]) return

  const newText = prompt('Edit task:', tasks[index].text)

  if (newText === null) return

  const trimmedText = newText.trim()

  if (!trimmedText) return

  tasks[index].text = trimmedText

  renderTasks(currentFilter)
}

// =========================================
// 09. DELETE TASK
// =========================================

function deleteTask(index) {
  if (!tasks[index]) return

  tasks.splice(index, 1)

  renderTasks(currentFilter)
}

// =========================================
// 10. FILTER TABS
// =========================================

function setActive(element) {
  document.querySelectorAll('.tabs button').forEach(button => {
    const active = button === element

    button.classList.toggle('active', active)
    button.setAttribute('aria-selected', String(active))
  })
}

allTab.addEventListener('click', () => {
  currentFilter = 'all'
  setActive(allTab)
  renderTasks(currentFilter)
})

pendingTab.addEventListener('click', () => {
  currentFilter = 'pending'
  setActive(pendingTab)
  renderTasks(currentFilter)
})

completedTab.addEventListener('click', () => {
  currentFilter = 'completed'
  setActive(completedTab)
  renderTasks(currentFilter)
})

// =========================================
// 11. CLEAR ALL
// =========================================

clearAllBtn.addEventListener('click', () => {
  if (tasks.length === 0) return

  if (!confirm('Are you sure you want to delete all tasks?')) {
    return
  }

  tasks = []

  renderTasks(currentFilter)
})

// =========================================
// 12. TASK LIST EVENT DELEGATION
// =========================================

taskList.addEventListener('change', event => {
  if (!event.target.matches('input[type="checkbox"]')) return

  const li = event.target.closest('li')
  const index = Number(li.dataset.index)

  toggleDone(index)
})

taskList.addEventListener('click', event => {
  const trigger = event.target.closest('.menu-trigger')

  if (trigger) {
    const menu = trigger.closest('.menu')
    const wasOpen = menu.classList.contains('open')

    closeMenus()

    if (!wasOpen) {
      menu.classList.add('open')
      trigger.setAttribute('aria-expanded', 'true')
    }

    return
  }

  const option = event.target.closest('.menu-content [data-action]')

  if (!option) return

  const li = option.closest('li')
  const index = Number(li.dataset.index)

  const action = option.dataset.action

  closeMenus()

  if (action === 'edit') {
    editTask(index)
  }

  if (action === 'delete') {
    deleteTask(index)
  }
})

// Support keyboard activation for menu items.

taskList.addEventListener('keydown', event => {
  const option = event.target.closest('.menu-content [data-action]')

  if (!option || (event.key !== 'Enter' && event.key !== ' ')) {
    return
  }

  event.preventDefault()
  option.click()
})

// =========================================
// 13. CLOSE MENUS
// =========================================

function closeMenus() {
  document.querySelectorAll('.menu.open').forEach(menu => {
    menu.classList.remove('open')

    const trigger = menu.querySelector('.menu-trigger')

    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false')
    }
  })
}

document.addEventListener('click', event => {
  if (!event.target.closest('.menu')) {
    closeMenus()
  }
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenus()
  }
})

// =========================================
// 14. INITIALIZE APPLICATION
// =========================================

renderTasks(currentFilter)
