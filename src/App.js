import AppSidebar from './components/Sidebar.js'
import FolderCard from './components/FolderCard.js'
import AvatarStack from './components/AvatarStack.js'
import FileTypeIcon from './components/FileTypeIcon.js'
import { ICONS } from './components/Icons.js'

const { ref, computed, onMounted } = Vue

export default {
  name: 'App',
  components: { AppSidebar, FolderCard, AvatarStack, FileTypeIcon },
  setup() {
    const appData     = ref(null)
    const activeNav   = ref('home')
    const sidebarOpen = ref(false)
    const searchQuery = ref('')
    const sortField   = ref('date')
    const sortAsc     = ref(false)
    const openMenu    = ref(null)

    onMounted(async () => {
      const res = await fetch('./data.json')
      appData.value = await res.json()
      document.addEventListener('click', () => { openMenu.value = null })
    })

    const displayedFolders = computed(() =>
      appData.value ? appData.value.folders.slice(0, 6) : []
    )

    const filteredFiles = computed(() => {
      if (!appData.value) return []
      let files = [...appData.value.recentFiles]
      if (searchQuery.value.trim()) {
        const q = searchQuery.value.toLowerCase()
        files = files.filter(f => f.name.toLowerCase().includes(q))
      }
      files.sort((a, b) => {
        let va, vb
        if (sortField.value === 'name') { va = a.name.toLowerCase(); vb = b.name.toLowerCase() }
        else if (sortField.value === 'size') { va = parseSize(a.size); vb = parseSize(b.size) }
        else { va = new Date(a.modifiedDate).getTime(); vb = new Date(b.modifiedDate).getTime() }
        if (va < vb) return sortAsc.value ? -1 : 1
        if (va > vb) return sortAsc.value ?  1 : -1
        return 0
      })
      return files
    })

    function parseSize(str) {
      if (!str) return 0
      const [num, unit] = str.split(' ')
      const n = parseFloat(num)
      if (unit === 'GB') return n * 1024 ** 3
      if (unit === 'MB') return n * 1024 ** 2
      if (unit === 'KB') return n * 1024
      return n
    }

    function setNav(id) { activeNav.value = id; sidebarOpen.value = false }

    function sortBy(field) {
      if (sortField.value === field) sortAsc.value = !sortAsc.value
      else { sortField.value = field; sortAsc.value = true }
    }

    function sortState(field) {
      if (sortField.value !== field) return 'none'
      return sortAsc.value ? 'asc' : 'desc'
    }

    function toggleFileMenu(e, id) {
      e.stopPropagation()
      openMenu.value = openMenu.value === id ? null : id
    }

    return {
      appData, activeNav, sidebarOpen, searchQuery,
      sortField, sortAsc, openMenu, ICONS,
      displayedFolders, filteredFiles,
      setNav, sortBy, sortState, toggleFileMenu
    }
  },

  template: `
    <div v-if="appData" class="layout">

      <div :class="['sidebar-overlay', { open: sidebarOpen }]" @click="sidebarOpen = false"></div>

      <AppSidebar
        :navItems="appData.navigation"
        :activeNav="activeNav"
        :storage="appData.storage"
        :isOpen="sidebarOpen"
        @nav-click="setNav"
      />

      <div class="main-area">

        <!-- TOPBAR :
             [Title+Subtitle] ... [Search] [notification] [settings] [avatar] -->
        <header class="topbar">
          <button class="topbar-hamburger" @click="sidebarOpen = true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="3" y1="6"  x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          <!-- Page heading -->
          <div class="topbar-heading">
            <h1 class="page-title">My Cloud</h1>
            <p class="page-subtitle">Welcome, {{ appData.user.name }}! 👋</p>
          </div>

          <div class="topbar-spacer"></div>

          <!-- Search -->
          <div class="search-wrap">
            <span class="search-icon" v-html="ICONS.search"></span>
            <input v-model="searchQuery" class="search-input" type="text" placeholder="Search anything here"/>
            <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- Notification + Settings + Avatar -->
          <div class="topbar-actions">
            <button class="topbar-icon-btn" aria-label="Notifications">
              <span class="topbar-btn-svg" v-html="ICONS.notification"></span>
              <span class="notif-dot"></span>
            </button>
            <button class="topbar-icon-btn" aria-label="Settings">
              <span class="topbar-btn-svg" v-html="ICONS.settings"></span>
            </button>
            <img :src="appData.user.avatar" :alt="appData.user.name" class="topbar-avatar"
              @error="e => e.target.style.opacity='0.3'"/>
          </div>
        </header>

        <!-- PAGE CONTENT -->
        <main class="page-content">

          <!-- All files -->
          <div class="section-header">
            <h2 class="section-title">All files</h2>
            <button class="btn-add-new">+ Add new</button>
          </div>

          <div class="folder-grid">
            <FolderCard v-for="folder in displayedFolders" :key="folder.id" :folder="folder"/>
          </div>

          <!-- Recent Files -->
          <div class="section-header" style="margin-top:36px;">
            <h2 class="section-title">Recent Files</h2>
          </div>

          <div class="files-table-wrap">
            <table class="files-table">
              <thead>
                <tr>
                  <th>
                    <button :class="['sort-btn', { active: sortField==='name' }]" @click="sortBy('name')">
                      Name <span class="sort-icon" v-html="ICONS.sort"></span>
                    </button>
                  </th>
                  <th class="col-shared">
                    <span class="sort-btn">Shared Users <span class="sort-icon" v-html="ICONS.sort"></span></span>
                  </th>
                  <th class="col-size">
                    <button :class="['sort-btn', { active: sortField==='size' }]" @click="sortBy('size')">
                      File Size <span class="sort-icon" v-html="ICONS.sort"></span>
                    </button>
                  </th>
                  <th class="col-modified">
                    <button :class="['sort-btn', { active: sortField==='date' }]" @click="sortBy('date')">
                      Last Modified <span class="sort-icon" v-html="ICONS.sort"></span>
                    </button>
                  </th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredFiles.length === 0">
                  <td colspan="5" class="empty-state">No files found matching "{{ searchQuery }}"</td>
                </tr>
                <tr v-for="file in filteredFiles" :key="file.id">
                  <td>
                    <div class="file-name-cell">
                      <FileTypeIcon :type="file.type" :iconPath="file.icon" />
                      <span class="file-name-text">{{ file.name }}</span>
                    </div>
                  </td>
                  <td class="col-shared">
                    <AvatarStack :users="file.sharedUsers" :totalCount="file.sharedUsersCount" :maxVisible="4"/>
                  </td>
                  <td class="col-size">{{ file.size }}</td>
                  <td class="col-modified">{{ file.modifiedDate }}</td>
                  <td @click.stop>
                    <div class="menu-wrap" style="display:flex;justify-content:flex-end;">
                      <button class="menu-btn" @click="e => toggleFileMenu(e, file.id)">
                        <span v-html="ICONS.more"></span>
                      </button>
                      <div v-if="openMenu === file.id" class="dropdown-menu">
                        <div class="dropdown-item">Open</div>
                        <div class="dropdown-item">Share</div>
                        <div class="dropdown-item">Download</div>
                        <div class="dropdown-item">Rename</div>
                        <div class="dropdown-item danger">Delete</div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
    <div v-else class="loading-screen">Loading...</div>
  `
}
