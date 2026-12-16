<script setup lang="ts">
import { ref } from 'vue'
import { site } from '../config'
import Sidebar from '../components/layout/Sidebar.vue'
import Header from '../components/layout/Header.vue'
import Footer from '../components/layout/Footer.vue'
import TabBar from '../components/ui/TabBar.vue'
import ContentSection from '../components/sections/ContentSection.vue'

const { profile, header, theme, tabs, footer } = site
const active = ref(0)
const open = ref(false)
</script>

<template>
  <div class="main" @keydown.esc="open = false">
    <Sidebar v-if="profile" v-model="open" :profile="profile" />
    <main class="right" :class="{ full: !profile }">
      <Header v-model="open" :header="header" :profile="profile" :theme="theme" />
      <TabBar v-model="active" :tabs="tabs" />
      <div v-for="(tab, i) in tabs" v-show="active === i" :key="i" class="content-active">
        <ContentSection v-for="(section, j) in tab.sections" :key="j" :section="section" :active="active === i" />
      </div>
      <Footer v-if="footer.length" :parts="footer" />
    </main>
  </div>
</template>
