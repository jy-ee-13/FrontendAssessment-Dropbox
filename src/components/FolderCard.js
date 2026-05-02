import AvatarStack from './AvatarStack.js'
import { ICONS } from './Icons.js'

const { ref, onMounted, onUnmounted } = Vue

export default {
  name: 'FolderCard',
  components: { AvatarStack },
  props: {
    folder: { type: Object, required: true }
  },
  setup() {
    const menuOpen = ref(false)
    function toggleMenu(e) { e.stopPropagation(); menuOpen.value = !menuOpen.value }
    function closeMenu() { menuOpen.value = false }
    onMounted(() => document.addEventListener('click', closeMenu))
    onUnmounted(() => document.removeEventListener('click', closeMenu))
    return { menuOpen, toggleMenu, ICONS }
  },
  template: `
    <div class="folder-card">
      <div class="folder-card-header">
        <div class="folder-info">
          <div class="folder-icon-wrap" v-html="ICONS.folder"></div>
          <div>
            <div class="folder-name">{{ folder.name }}</div>
            <div class="folder-date">{{ folder.modifiedDate }}</div>
          </div>
        </div>
        <div class="menu-wrap" @click.stop>
          <button class="menu-btn" @click="toggleMenu" aria-label="More options">
            <span v-html="ICONS.more"></span>
          </button>
          <div v-if="menuOpen" class="dropdown-menu">
            <div class="dropdown-item">Open</div>
            <div class="dropdown-item">Share</div>
            <div class="dropdown-item">Download</div>
            <div class="dropdown-item">Rename</div>
            <div class="dropdown-item danger">Delete</div>
          </div>
        </div>
      </div>
      <div class="folder-card-footer">
        <div>
          <div class="footer-label">Shared Users</div>
          <AvatarStack :users="folder.sharedUsers" :totalCount="folder.sharedUsersCount" :maxVisible="4"/>
        </div>
        <div style="text-align:right;">
          <div class="footer-label">Inside Files</div>
          <span class="files-badge">{{ folder.insideFiles.toLocaleString() }}</span>
        </div>
      </div>
    </div>
  `
}
