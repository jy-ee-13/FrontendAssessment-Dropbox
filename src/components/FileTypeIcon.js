import { ICONS } from './Icons.js'

export default {
  name: 'FileTypeIcon',
  props: {
    type: { type: String, default: 'default' },
    iconPath: { type: String, default: '' }
  },
  setup() { return { ICONS } },
  computed: {
    iconKey() {
      const map = { image: 'file-image', archive: 'folder', video: 'video' }
      return map[this.type] || null
    },
    bgClass() {
      const map = { image: 'type-image', archive: 'type-archive', video: 'type-video', default: 'type-default' }
      return map[this.type] || map.default
    }
  },
  template: `
    <div :class="['file-icon-wrap', bgClass]">
      <span v-if="iconKey" class="file-type-svg" v-html="ICONS[iconKey]"></span>
      <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
        <polyline points="13,2 13,9 20,9"/>
      </svg>
    </div>
  `
}