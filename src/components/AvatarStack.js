const { computed } = Vue

export default {
  name: 'AvatarStack',
  props: {
    users: { type: Array, default: () => [] },
    totalCount: { type: Number, default: 0 },
    maxVisible: { type: Number, default: 4 }
  },
  setup(props) {
    const visibleUsers = computed(() => props.users.slice(0, props.maxVisible))
    const overflowCount = computed(() => {
      const total = props.totalCount || props.users.length
      const shown = Math.min(props.users.length, props.maxVisible)
      return total > shown ? total - shown : 0
    })
    return { visibleUsers, overflowCount }
  },
  template: `
    <div class="avatar-stack">
      <img
        v-for="(user, i) in visibleUsers"
        :key="i"
        :src="user.avatar"
        :alt="user.name"
        class="av-img"
        @error="e => e.target.style.visibility = 'hidden'"
      />
      <div v-if="overflowCount > 0" class="av-overflow">+{{ overflowCount }}</div>
    </div>
  `
}
