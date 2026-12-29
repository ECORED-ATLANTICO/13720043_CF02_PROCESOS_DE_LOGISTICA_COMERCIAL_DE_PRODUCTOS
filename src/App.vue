<template lang="pug">
#app.app
  Header
  .contenedor-principal
    AsideMenu
    section.seccion-principal
      router-view
  BarraAvance
  Accesibilidad
</template>

<script>
export default {
  name: 'App',
  mounted() {
    this.$aos.init({
      offset: 100,
      once: true,
    })
    document.addEventListener('click', this.handleContenidosAnchorClick)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleContenidosAnchorClick)
  },
  methods: {
    handleContenidosAnchorClick(event) {
      const link = event.target?.closest?.('a[href="#contenidos"]')
      if (!link) return
      event.preventDefault()
      const targetEl = document.getElementById('contenidos')
      if (targetEl) {
        const HEADER_OFFSET = 100
        const top =
          targetEl.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        window.scrollTo({ top, behavior: 'smooth' })
      } else {
        this.$router.push({ name: 'inicio', hash: '#contenidos' })
      }
    },
  },
}
</script>

<style lang="sass"></style>
