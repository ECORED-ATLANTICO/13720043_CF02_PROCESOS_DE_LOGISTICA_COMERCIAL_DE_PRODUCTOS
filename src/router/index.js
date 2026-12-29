import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from '@ecored-sena/boulder-kit/plugin/components/Inicio.vue'
import Curso from '@ecored-sena/boulder-kit/plugin/components/plantilla/Curso.vue'
import Glosario from '@ecored-sena/boulder-kit/plugin/components/Glosario.vue'
import Referencias from '@ecored-sena/boulder-kit/plugin/components/Referencias.vue'
import Creditos from '@ecored-sena/boulder-kit/plugin/components/Creditos.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: Inicio,
    },
    {
      path: '/contenidos',
      redirect: { name: 'inicio', hash: '#contenidos' },
    },
    {
      path: '/introduccion',
      name: 'introduccion',
      component: () =>
        import(/* webpackChunkName: "intro" */ '../views/Introduccion.vue'),
    },
    {
      path: '/curso',
      name: 'curso',
      component: Curso,
      redirect: {
        name: 'tema1',
      },
      children: [
        {
          path: 'tema1',
          name: 'tema1',
          component: () =>
            import(/* webpackChunkName: "tema1" */ '../views/Tema1.vue'),
        },
        {
          path: 'tema2',
          name: 'tema2',
          component: () =>
            import(/* webpackChunkName: "tema2" */ '../views/Tema2.vue'),
        },
        {
          path: 'tema3',
          name: 'tema3',
          component: () =>
            import(/* webpackChunkName: "tema3" */ '../views/Tema3.vue'),
        },
        {
          path: 'tema4',
          name: 'tema4',
          component: () =>
            import(/* webpackChunkName: "tema4" */ '../views/Tema4.vue'),
        },
        {
          path: 'tema5',
          name: 'tema5',
          component: () =>
            import(/* webpackChunkName: "tema5" */ '../views/Tema5.vue'),
        },
      ],
    },
    {
      path: '/actividad',
      name: 'actividad',
      component: () =>
        import(/* webpackChunkName: "actividad" */ '../views/Actividad.vue'),
    },
    {
      path: '/glosario',
      name: 'glosario',
      component: Glosario,
    },
    {
      path: '/referencias',
      name: 'referencias',
      component: Referencias,
    },
    {
      path: '/sintesis',
      name: 'sintesis',
      component: () =>
        import(/* webpackChunkName: "sintesis" */ '../views/sintesis.vue'),
    },
    {
      path: '/creditos',
      name: 'creditos',
      component: Creditos,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      const HEADER_OFFSET = 100
      const targetHash = to.hash

      return new Promise((resolve) => {
        let userInteracted = false
        let rafId = null
        let finishTimer = null
        let observer = null
        const imgListeners = []

        const findTarget = () => {
          try {
            return document.querySelector(targetHash)
          } catch {
            return document.getElementById(targetHash.replace('#', ''))
          }
        }

        const scrollToTarget = (behavior = 'auto') => {
          if (userInteracted) return false
          const targetEl = findTarget()
          if (!targetEl) return false
          const top =
            targetEl.getBoundingClientRect().top +
            window.scrollY -
            HEADER_OFFSET
          window.scrollTo({ top: Math.max(0, top), behavior })
          return true
        }

        const cleanup = () => {
          if (observer) {
            observer.disconnect()
            observer = null
          }
          if (rafId) {
            cancelAnimationFrame(rafId)
            rafId = null
          }
          if (finishTimer) {
            clearTimeout(finishTimer)
            finishTimer = null
          }
          window.removeEventListener('wheel', onUserInteract)
          window.removeEventListener('touchstart', onUserInteract)
          window.removeEventListener('keydown', onUserInteract)
          imgListeners.forEach(([img, fn]) => {
            img.removeEventListener('load', fn)
            img.removeEventListener('error', fn)
          })
          imgListeners.length = 0
        }

        const onUserInteract = () => {
          userInteracted = true
          cleanup()
        }

        const scheduleAdjust = () => {
          if (userInteracted) return
          if (rafId) cancelAnimationFrame(rafId)
          rafId = requestAnimationFrame(() => {
            scrollToTarget('auto')
          })
        }

        window.addEventListener('wheel', onUserInteract, { passive: true })
        window.addEventListener('touchstart', onUserInteract, { passive: true })
        window.addEventListener('keydown', onUserInteract, { passive: true })

        const startTracking = () => {
          scrollToTarget('auto')
          const imgs = document.querySelectorAll('.curso-main-container img')
          imgs.forEach((img) => {
            if (!img.complete) {
              const fn = () => scheduleAdjust()
              img.addEventListener('load', fn, { once: true })
              img.addEventListener('error', fn, { once: true })
              imgListeners.push([img, fn])
            }
          })

          observer = new ResizeObserver(() => {
            scheduleAdjust()
          })
          observer.observe(document.body)

          finishTimer = setTimeout(() => {
            scrollToTarget('auto')
            cleanup()
          }, 1500)

          resolve(false)
        }

        let attempts = 0
        const waitForTarget = () => {
          if (findTarget() || attempts >= 20) {
            startTracking()
          } else {
            attempts += 1
            setTimeout(waitForTarget, 50)
          }
        }
        waitForTarget()
      })
    }
    return { top: 0 }
  },
})

export default router
