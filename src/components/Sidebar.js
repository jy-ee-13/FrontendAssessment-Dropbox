import { ICONS } from './Icons.js'

export default {
  name: 'AppSidebar',
  props: {
    navItems: { type: Array, default: () => [] },
    activeNav: { type: String, default: '' },
    storage: { type: Object, default: () => ({}) },
    isOpen: { type: Boolean, default: false }
  },
  emits: ['nav-click'],
  setup() {
    return { ICONS }
  },
  template: `
    <aside :class="['sidebar', { open: isOpen }]">
      <!-- Logo -->
      <div class="sidebar-logo">
        <span class="sidebar-logo-mark" v-html="ICONS.logo"></span>
        <span class="sidebar-logo-text">Dropbox</span>
      </div>

      <!-- Nav items -->
      <nav class="sidebar-nav">
        <button
          v-for="item in navItems"
          :key="item.id"
          :class="['nav-item', { active: activeNav === item.id }]"
          @click="$emit('nav-click', item.id)"
        >
          <!-- <span class="nav-icon-wrap" v-html="ICONS[item.id] || ICONS.home"></span>-->
          <span class="nav-icon-wrap">
            <img :src="item.icon" :alt="item.label" class="nav-svg-icon" />
          </span>
          <span>{{ item.label }}</span>
        </button>
      </nav>

      <!-- Storage widget Card -->
      <div class="sidebar-storage-card">
        <div class="storage-illustration">
          <svg class="storage-folder-icon" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="clayShadow" x="-20%" y="-20%" width="150%" height="150%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="0" dy="2" result="offsetblur"/>
                <feComponentTransfer><feFuncA type="linear" slope="0.2"/></feComponentTransfer>
                <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            
            <!-- Folder Back -->
            <rect x="10" y="30" width="75" height="58" rx="4" fill="#EBC366" />

            <!-- Blue Papers: Now tilted towards the RIGHT -->
            <rect x="18" y="25" width="50" height="35" rx="3" fill="#3B82F6" transform="rotate(3 60 50)" filter="url(#clayShadow)" />
            <g transform="rotate(20 70 45)" filter="url(#clayShadow)">
              <rect x="25" y="22" width="55" height="45" rx="4" fill="#7DD3FC" />
              <rect x="35" y="34" width="35" height="4" rx="2" fill="#A78BFA" />
              <rect x="35" y="42" width="25" height="4" rx="2" fill="#A78BFA" />
            </g>

            <!-- Folder Front -->
            <g filter="url(#clayShadow)">
              <path d="M10 52 C 10 50, 12 48, 16 48 H 45 L 48 52 H 81 C 85 52, 87 54, 87 58 V 86 C 87 90, 85 92, 81 92 H 16 C 12 92, 10 90, 10 86 Z" fill="#F0C76B" />
            </g>
          </svg>
        </div>
        
        <div class="storage-info">
          <div class="storage-label">{{ storage.percentage }}% In-use</div>
          <!-- Progress Bar Container -->
          <div class="storage-bar-wrap">
            <!-- This :style binding is what makes the progress bar appear -->
            <div 
              class="storage-bar-fill" 
              :style="{ width: storage.percentage + '%' }"
            ></div>
          </div>

          <!-- Numbers Container -->
          <div class="storage-numbers">
            <span>{{ storage.used }}{{ storage.unit }}</span>
            <span>{{ storage.total }}{{ storage.unit }}</span>
          </div>
          <button class="btn-upgrade">Upgrade</button>
        </div>
      </div>
    </aside>
  `
}