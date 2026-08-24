<template>
  <transition name="sidebar-overlay-fade">
    <div
      v-if="isMobile && mobileOpen"
      class="sidebar-overlay"
      @click="closeMobile"
    />
  </transition>

  <aside
    class="sidebar"
    :class="{
      'sidebar--collapsed': collapsed && !isMobile,
      'sidebar--mobile-open': isMobile && mobileOpen
    }"
  >
    <div class="sidebar-header">
      <div class="sidebar-brand">
        <span class="sidebar-brand-mark">C</span>
        <span class="sidebar-brand-name">{{ t('nav.companyName') }}</span>
      </div>
      <button
        v-if="!isMobile"
        type="button"
        class="sidebar-collapse-btn"
        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        @click="toggleCollapsed"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" :style="{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }">
          <path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>

    <nav class="sidebar-nav" aria-label="Primary navigation">
      <router-link
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="sidebar-link"
        :aria-current="isActive(item.to) ? 'page' : undefined"
        @click="closeMobile"
      >
        <span class="sidebar-link-icon" v-html="item.icon" />
        <span class="sidebar-link-label">{{ item.label }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <slot name="footer" />
    </div>
  </aside>
</template>

<script>
import { useRoute } from 'vue-router'
import { useSidebar } from '../composables/useSidebar'
import { useI18n } from '../composables/useI18n'

export default {
  name: 'AppSidebar',
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  setup() {
    const route = useRoute()
    const { collapsed, isMobile, mobileOpen, toggleCollapsed, closeMobile } = useSidebar()
    const { t } = useI18n()

    const isActive = (to) => route.path === to

    return { collapsed, isMobile, mobileOpen, toggleCollapsed, closeMobile, isActive, t }
  }
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: var(--sidebar-width, 260px);
  background: var(--color-surface, #ffffff);
  border-right: 1px solid var(--color-border, #e2e8f0);
  display: flex;
  flex-direction: column;
  transition: width 0.2s ease, transform 0.2s ease;
  z-index: 200;
  overflow: hidden;
}

.sidebar--collapsed {
  width: var(--sidebar-width-collapsed, 72px);
}

.sidebar--collapsed .sidebar-brand-name,
.sidebar--collapsed .sidebar-link-label {
  opacity: 0;
  width: 0;
  overflow: hidden;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 1rem;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
  flex-shrink: 0;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  overflow: hidden;
  font-weight: 700;
  font-size: 0.9375rem;
  color: var(--color-text, #0f172a);
  white-space: nowrap;
  min-width: 0;
}

.sidebar-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--color-accent, #2563eb);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  flex-shrink: 0;
}

.sidebar-brand-name {
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 0.15s ease, width 0.2s ease;
}

.sidebar-collapse-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 6px;
  background: transparent;
  color: var(--color-text-muted, #64748b);
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.15s ease, color 0.15s ease;
}

.sidebar-collapse-btn:hover {
  background: var(--color-surface-hover, #f1f5f9);
  color: var(--color-text, #0f172a);
}

.sidebar-collapse-btn:focus-visible {
  outline: 2px solid var(--color-accent, #2563eb);
  outline-offset: 2px;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  color: var(--color-text-muted, #64748b);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9375rem;
  transition: background 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  overflow: hidden;
}

.sidebar-link:hover {
  background: var(--color-surface-hover, #f1f5f9);
  color: var(--color-text, #0f172a);
}

.sidebar-link[aria-current='page'] {
  background: var(--color-accent-subtle, #eff6ff);
  color: var(--color-accent, #2563eb);
}

.sidebar-link:focus-visible {
  outline: 2px solid var(--color-accent, #2563eb);
  outline-offset: -2px;
}

.sidebar-link-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.sidebar-link-label {
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 0.15s ease;
}

.sidebar-footer {
  padding: 0.75rem;
  border-top: 1px solid var(--color-border, #e2e8f0);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.4);
  z-index: 199;
}

.sidebar-overlay-fade-enter-active,
.sidebar-overlay-fade-leave-active {
  transition: opacity 0.2s ease;
}
.sidebar-overlay-fade-enter-from,
.sidebar-overlay-fade-leave-to {
  opacity: 0;
}

@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
    width: var(--sidebar-width, 260px) !important;
    box-shadow: 4px 0 24px rgba(15, 23, 42, 0.12);
  }
  .sidebar--mobile-open {
    transform: translateX(0);
  }
}
</style>
