import { ref, onMounted, onUnmounted } from 'vue'

const STORAGE_KEY = 'sidebar:collapsed'
const MOBILE_BREAKPOINT = 1024

const collapsed = ref(localStorage.getItem(STORAGE_KEY) === 'true')
const isMobile = ref(false)
const mobileOpen = ref(false)

function updateIsMobile() {
  isMobile.value = window.innerWidth < MOBILE_BREAKPOINT
  if (!isMobile.value) mobileOpen.value = false
}

export function useSidebar() {
  onMounted(() => {
    updateIsMobile()
    window.addEventListener('resize', updateIsMobile)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateIsMobile)
  })

  function toggleCollapsed() {
    collapsed.value = !collapsed.value
    localStorage.setItem(STORAGE_KEY, String(collapsed.value))
  }

  function toggleMobile() {
    mobileOpen.value = !mobileOpen.value
  }

  function closeMobile() {
    mobileOpen.value = false
  }

  return { collapsed, isMobile, mobileOpen, toggleCollapsed, toggleMobile, closeMobile }
}
