<script setup>
import { computed, ref } from 'vue'
import { categories } from '../../data/articles'

const title = ref('')
const standfirst = ref('')
const section = ref(categories[0].slug)
const tags = ref('')
const fileName = ref('')
const sources = ref([''])
const editor = ref(null)
const showPreview = ref(false)
const note = ref('')
const noteTone = ref('')

function onFileChange(event) {
  const file = event.target.files?.[0]
  fileName.value = file ? file.name : ''
}

function addSource() {
  sources.value.push('')
}

function removeSource(i) {
  sources.value.splice(i, 1)
}

function exec(cmd, value = null) {
  editor.value?.focus()
  document.execCommand(cmd, false, value)
}

function addLink() {
  const url = window.prompt('Link address')
  if (url) exec('createLink', url)
}

const previewReady = computed(() => title.value.trim().length > 0)

function publish() {
  noteTone.value = 'error'
  note.value = 'Nothing was published: this editor is not connected to the newsroom API yet.'
}

function saveDraft() {
  noteTone.value = 'error'
  note.value = 'Nothing was saved: this editor is not connected to the newsroom API yet.'
}
</script>

<template>
  <div>
    <div class="admin__top">
      <div>
        <h1>Compose</h1>
        <p class="admin__sub">Draft a story, check it in preview, hand it to the desk</p>
      </div>
    </div>

    <form class="admin-form" novalidate @submit.prevent>
      <div class="admin-field">
        <label for="compose-title">Headline</label>
        <input id="compose-title" v-model="title" name="title" type="text" placeholder="Say the thing, in seven words" />
      </div>

      <div class="admin-field">
        <label for="compose-standfirst">Standfirst</label>
        <textarea id="compose-standfirst" v-model="standfirst" name="standfirst" placeholder="One sentence under the headline"></textarea>
      </div>

      <div class="admin-row">
        <div class="admin-field">
          <label for="compose-section">Section</label>
          <select id="compose-section" v-model="section" name="section">
            <option v-for="c in categories" :key="c.slug" :value="c.slug">{{ c.name }}</option>
          </select>
        </div>
        <div class="admin-field">
          <label for="compose-tags">Tags</label>
          <input id="compose-tags" v-model="tags" name="tags" type="text" placeholder="models, regulators, Lagos" />
        </div>
      </div>

      <div class="admin-field">
        <label for="compose-image">Featured image</label>
        <input id="compose-image" type="file" accept="image/*" @change="onFileChange" />
        <span class="admin-note">{{ fileName ? `Selected: ${fileName}` : 'No image chosen yet' }}</span>
      </div>

      <div class="admin-field">
        <label for="compose-body">Body</label>
        <div class="admin-toolbar" role="toolbar" aria-label="Formatting">
          <button type="button" aria-label="Bold" @click="exec('bold')"><strong>B</strong></button>
          <button type="button" aria-label="Italic" @click="exec('italic')"><em>I</em></button>
          <button type="button" @click="exec('formatBlock', '<h2>')">Heading</button>
          <button type="button" @click="exec('insertUnorderedList')">List</button>
          <button type="button" @click="addLink">Link</button>
        </div>
        <div
 id="compose-body"
          ref="editor"
          class="admin-editor"
          contenteditable="true"
          role="textbox"
          aria-multiline="true"
          aria-label="Article body"
        ><h2>Open with the fact</h2><p>Write the copy the desk would publish. Nothing here leaves the browser until the API is wired.</p></div>
      </div>

      <div class="admin-field">
        <label>Sources and references</label>
        <div v-for="(s, i) in sources" :key="i" class="admin-row mb-sm">
          <input
            v-model="sources[i]"
            :name="`source-${i}`"
            type="url"
            :aria-label="`Source ${i + 1}`"
            placeholder="https://"
          />
          <button v-if="sources.length > 1" class="btn btn--quiet btn--small" type="button" @click="removeSource(i)">
            Remove
          </button>
        </div>
        <div>
          <button class="btn btn--quiet btn--small" type="button" @click="addSource">Add a source</button>
        </div>
      </div>

      <div class="admin-actions">
        <button class="btn btn--secondary" type="button" @click="showPreview = !showPreview">
          {{ showPreview ? 'Hide preview' : 'Preview' }}
        </button>
        <button class="btn btn--secondary" type="button" @click="saveDraft">Save draft</button>
        <button class="btn" type="button" @click="publish">Publish</button>
        <p class="admin-note" :data-tone="noteTone || undefined" role="status">{{ note }}</p>
      </div>
    </form>

    <div v-if="showPreview" class="admin-preview" aria-live="polite">
      <p class="admin__sub">Preview</p>
      <template v-if="previewReady">
        <h2>{{ title }}</h2>
        <p v-if="standfirst">{{ standfirst }}</p>
        <div v-html="editor?.innerHTML"></div>
      </template>
      <p v-else class="admin-note">Add a headline to see the preview.</p>
    </div>
  </div>
</template>
