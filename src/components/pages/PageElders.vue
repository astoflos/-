<template>
  <div class="elders-page">
    <!-- 长老院头图 -->
    <section class="elders-hero card" v-reveal>
      <div class="elders-hero-main">
        <p class="elders-kicker">EDEN COUNCIL · ELDERS</p>
        <h2>{{ elders.title || '长老院' }}</h2>
        <p class="elders-sub">{{ elders.subtitle || '垂帘听政 · 四位长老' }}</p>
        <p class="elders-intro">{{ elders.intro }}</p>
        <div class="hero-meta">
          <span class="tag solid">{{ regent.title || '垂帘听政' }}</span>
          <span class="tag">四位长老</span>
          <span class="tag">选举 / 任命制</span>
        </div>
      </div>
      <div class="elders-emblem" aria-hidden="true">
        <v-icon size="44">mdi-account-star-outline</v-icon>
        <span>长老院</span>
      </div>
    </section>

    <!-- 垂帘听政 -->
    <section class="section" v-reveal>
      <div class="section-head">
        <i class="bar"></i>
        <h2>垂帘听政</h2>
        <span>REGENT</span>
      </div>
      <article class="regent-card card">
        <div class="regent-avatar">
          <img v-if="regentMember.avatar" :src="regentMember.avatar" :alt="regentMember.name" />
          <span v-else>{{ initial(regentMember.name) }}</span>
        </div>
        <div class="regent-info">
          <div class="regent-top">
            <span class="regent-badge">常设 · 不参与轮换</span>
            <h3>{{ regentMember.name }}</h3>
            <p>{{ regentMember.id }}</p>
          </div>
          <p class="regent-duty">{{ regent.duty }}</p>
        </div>
        <span class="regent-seal" aria-hidden="true">听政</span>
      </article>
    </section>

    <!-- 四位长老 -->
    <section class="section" v-reveal>
      <div class="section-head">
        <i class="bar"></i>
        <h2>四位长老</h2>
        <span>共 4 席 · 选举任命制</span>
      </div>

      <div class="elder-grid">
        <article
          v-for="(seat, index) in seats"
          :key="seat.key"
          class="elder-card card"
          :class="{ 'is-empty': !holderOf(seat), 'is-acting': isActing(seat) }"
          :style="{ '--elder-tint': seat.tint || '#7a66d6' }"
        >
          <div class="elder-top">
            <span class="elder-index">0{{ index + 1 }}</span>
            <span class="elder-badge" :class="{ empty: !holderOf(seat), acting: isActing(seat) }">
              {{ holderOf(seat) ? (isActing(seat) ? '代理长老' : '长老') : '席位空缺' }}
            </span>
          </div>

          <h3>{{ seat.name }}</h3>
          <p class="elder-duty">{{ seat.duty }}</p>

          <div v-if="holderOf(seat)" class="elder-holder">
            <img v-if="holderOf(seat).avatar" :src="holderOf(seat).avatar" :alt="holderOf(seat).name" />
            <span v-else class="elder-avatar" :style="{ background: holderOf(seat).color || '#7a66d6' }">
              {{ initial(holderOf(seat).name) }}
            </span>
            <span class="elder-name">
              <b>{{ holderOf(seat).name }}</b>
              <em>{{ holderOf(seat).id }}</em>
            </span>
          </div>
          <div v-else class="elder-holder none">
            <span class="elder-avatar blank">?</span>
            <span class="elder-name"><b>待定</b><em>等待长老院任命</em></span>
          </div>

          <button v-if="isAdmin" class="elder-edit" type="button" @click="openEditor(seat)">
            {{ holderOf(seat) ? '更换长老' : '任命长老' }}
          </button>
        </article>
      </div>

      <p class="elders-note">{{ elders.note }}</p>
    </section>

    <div class="footer">
      <span v-for="line in configdata.statement" :key="line">{{ line }}<br /></span>
      <span>长老由公会成员选举产生，管理员可在本页任免并标记代理；任命后成员名册同步显示。</span>
    </div>

    <!-- 任命长老 -->
    <v-dialog v-model="dialog" max-width="430">
      <div class="dialog-card" v-if="editing">
        <h2 class="dialog-title">任命{{ editing.name }}</h2>

        <label class="field">
          <span>从名册里选一个人</span>
          <select v-model="pick">
            <option value="">— 撤掉此长老 —</option>
            <option v-for="m in roster" :key="m.id" :value="m.id">{{ m.name }}（{{ m.id }}）</option>
          </select>
        </label>

        <label class="elder-check">
          <input v-model="acting" type="checkbox" :disabled="!pick" />
          <span>标记为「代理长老」</span>
        </label>

        <p v-if="err" class="err">{{ err }}</p>

        <button class="eden-join" type="button" style="width: 100%; margin-top: 6px;" :disabled="busy" @click="saveLeader">
          {{ busy ? '保存中…' : '保存' }}
        </button>
      </div>
    </v-dialog>

    <v-snackbar v-model="snackbar" :timeout="2000" location="bottom" rounded="pill">
      {{ snackText }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { api } from '../../lib/api.js'
import { auth } from '../../lib/auth.js'

const props = defineProps({
  configdata: { type: Object, required: true }
})

const config = computed(() => props.configdata)
const elders = computed(() => config.value.elders || {})
const regent = computed(() => elders.value.regent || {})
const seats = computed(() => elders.value.seats || [])

const settings = ref({})
const extraMembers = ref([])
const dialog = ref(false)
const editing = ref(null)
const pick = ref('')
const acting = ref(false)
const busy = ref(false)
const err = ref('')
const snackbar = ref(false)
const snackText = ref('')

const isAdmin = computed(() => {
  if (!auth.user) return false
  const list = (config.value.auth && config.value.auth.memberAdmins) || ['guoguo', 'ruo_xi']
  return list.map(id => String(id).toLowerCase()).includes(String(auth.user.gameName || '').toLowerCase())
})

/** 名册 = config 里写死的 + 页面上录入的 */
const roster = computed(() => [
  ...(config.value.members || []),
  ...extraMembers.value
].map(m => ({ ...m, uid: m.uid || '' })))

const regentMember = computed(() => {
  const r = regent.value
  const hit = roster.value.find(m => String(m.id).toLowerCase() === String(r.id || '').toLowerCase())
  return {
    name: (hit && hit.name) || r.name || '楉夕',
    id: (hit && hit.id) || r.id || 'ruo_xiao_xi',
    avatar: hit && hit.avatar,
    color: (hit && hit.color) || '#7a66d6'
  }
})

function initial(name) {
  const s = String(name || '').trim()
  return s ? s.slice(0, 1).toUpperCase() : '?'
}

function holderOf(seat) {
  const s = settings.value[seat.key]
  if (!s || !s.leader) return null
  return roster.value.find(m => String(m.id).toLowerCase() === String(s.leader).toLowerCase()) || { name: s.leader, id: s.leader }
}

function isActing(seat) {
  const s = settings.value[seat.key]
  return Boolean(s && s.acting)
}

function openEditor(seat) {
  editing.value = seat
  const s = settings.value[seat.key] || {}
  pick.value = s.leader || ''
  acting.value = Boolean(s.acting)
  err.value = ''
  dialog.value = true
}

async function saveLeader() {
  if (!editing.value || busy.value) return
  busy.value = true
  err.value = ''
  try {
    const res = await api.setElder(editing.value.key, pick.value, pick.value ? acting.value : false)
    settings.value = res.items || {}
    dialog.value = false
    snackText.value = pick.value ? `已任命：${pick.value}` : '已撤掉此长老'
    snackbar.value = true
  } catch (e) {
    err.value = e.message || '保存失败'
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  try {
    const res = await api.elders()
    settings.value = res.items || {}
  } catch (e) {
    settings.value = {}
  }
  try {
    const res = await api.members()
    extraMembers.value = res.items || []
  } catch (e) {
    extraMembers.value = []
  }
})
</script>

<style scoped>
.elders-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(180px, 0.7fr);
  gap: 20px;
  align-items: center;
  padding: 24px;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(247, 240, 255, 0.9));
}

.elders-kicker {
  margin: 0 0 8px;
  font-family: "digitalfont", monospace;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--eden-accent);
}

.elders-hero h2 {
  margin: 0;
  font-family: "myfont", "STXingkai", "华文行楷", cursive;
  font-size: 38px;
  font-weight: 400;
  letter-spacing: 0.06em;
  color: var(--eden-ink);
}

.elders-sub {
  margin: 6px 0 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--eden-accent);
}

.elders-intro {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.8;
  color: var(--eden-ink-2);
}

.elders-emblem {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #fff;
  background: linear-gradient(145deg, #4b3a8e, #7a66d6 58%, #ef9ac1);
  border-radius: 50%;
  box-shadow: 0 16px 34px rgba(74, 54, 140, 0.25);
}

.elders-emblem span {
  font-family: "myfont", cursive;
  font-size: 15px;
  letter-spacing: 0.12em;
}

.regent-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 22px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(122, 102, 214, 0.12), rgba(239, 154, 193, 0.12));
  border-color: rgba(122, 102, 214, 0.2);
}

.regent-avatar {
  flex: 0 0 74px;
  width: 74px;
  height: 74px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(145deg, #4b3a8e, #7a66d6);
  border: 3px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  box-shadow: 0 8px 20px rgba(74, 54, 140, 0.22);
}

.regent-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.regent-info {
  min-width: 0;
}

.regent-top {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
}

.regent-badge {
  flex: 0 0 auto;
  padding: 3px 8px;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
  background: var(--eden-accent);
  border-radius: 999px;
}

.regent-top h3 {
  margin: 0;
  font-size: 20px;
}

.regent-top p {
  margin: 0;
  font-size: 11px;
  color: var(--eden-muted);
}

.regent-duty {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.75;
  color: var(--eden-ink-2);
}

.regent-seal {
  position: absolute;
  right: 18px;
  bottom: 12px;
  padding: 4px 8px;
  font-family: "myfont", cursive;
  font-size: 12px;
  color: var(--eden-accent);
  border: 1px solid rgba(122, 102, 214, 0.35);
  border-radius: 6px;
  transform: rotate(-8deg);
  opacity: 0.7;
}

.elder-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.elder-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 16px 18px;
  border-left: 4px solid var(--elder-tint);
}

.elder-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.elder-index {
  font-family: "digitalfont", monospace;
  font-size: 20px;
  line-height: 1;
  color: var(--elder-tint);
  opacity: 0.8;
}

.elder-badge {
  padding: 2px 8px;
  font-size: 10px;
  font-weight: 700;
  color: var(--eden-accent);
  background: rgba(122, 102, 214, 0.1);
  border-radius: 999px;
}

.elder-badge.acting {
  color: #a15c1f;
  background: rgba(241, 196, 106, 0.22);
}

.elder-badge.empty {
  color: var(--eden-muted);
  background: rgba(143, 135, 168, 0.12);
}

.elder-card h3 {
  margin: 0;
  font-size: 16px;
  color: var(--eden-ink);
}

.elder-duty {
  flex: 1;
  margin: 6px 0 12px;
  font-size: 12px;
  line-height: 1.7;
  color: var(--eden-ink-2);
}

.elder-holder {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px dashed var(--eden-line);
}

.elder-holder img,
.elder-avatar {
  flex: 0 0 34px;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  border-radius: 50%;
  object-fit: cover;
}

.elder-avatar.blank {
  color: var(--eden-muted);
  background: rgba(143, 135, 168, 0.14);
}

.elder-name {
  min-width: 0;
  display: flex;
  flex-direction: column;
  text-align: left;
}

.elder-name b {
  font-size: 12.5px;
  color: var(--eden-ink);
}

.elder-name em {
  font-style: normal;
  font-size: 10.5px;
  color: var(--eden-muted);
}

.elder-edit {
  margin-top: 10px;
  padding: 7px 10px;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--eden-accent);
  background: rgba(122, 102, 214, 0.08);
  border: 1px dashed rgba(122, 102, 214, 0.32);
  border-radius: 9px;
  cursor: pointer;
}

.elder-edit:hover {
  background: rgba(122, 102, 214, 0.14);
}

.elders-note {
  margin: 12px 0 0;
  font-size: 11px;
  line-height: 1.7;
  color: var(--eden-muted);
}

.elder-check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0 8px;
  font-size: 12px;
  color: var(--eden-ink-2);
}

@media (max-width: 760px) {
  .elders-hero {
    grid-template-columns: 1fr;
    padding: 18px;
  }

  .elders-hero h2 {
    font-size: 29px;
  }

  .elders-emblem {
    width: 110px;
    height: 110px;
  }

  .elder-grid {
    grid-template-columns: 1fr;
  }

  .regent-card {
    align-items: flex-start;
    padding: 16px;
  }

  .regent-avatar {
    flex-basis: 56px;
    width: 56px;
    height: 56px;
    font-size: 22px;
  }

  .regent-seal {
    display: none;
  }
}
</style>
