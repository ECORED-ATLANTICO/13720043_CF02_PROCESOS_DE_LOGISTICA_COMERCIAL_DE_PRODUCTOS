<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Control y mejora del proceso de despacho



    .container
      .row.mb-lg-4.mb-4.justify-content-center.align-items-center
        .col-lg-12.col-md-12
          .row.align-items-center.bg-fondo-09.p-4
            .col-lg-auto.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema5/img01.svg", style="max-width: 150px").mx-auto
            .col-lg.order-2
              p.mb-0(data-aos="fade-right") El control del despacho comprende las actividades de seguimiento, medición y evaluación que permiten comprobar el cumplimiento de la programación y los procedimientos establecidos. Su aplicación facilita la identificación de desviaciones, la gestión de novedades y la implementación de mejoras orientadas a fortalecer la eficiencia, la trazabilidad y la calidad del servicio.

    separador
    
    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.1 Seguimiento del despacho

    
    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img02.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 El seguimiento del despacho consiste en controlar el desarrollo de las operaciones logísticas para verificar el cumplimiento de los tiempos, las condiciones de entrega y los procedimientos establecidos.

        .container
          .row.align-items-center.bg-fondo-07.br-15.mb-4.p-3
            .col-lg-auto.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema5/img03.svg", style="max-width: 150px").mx-auto
            .col-lg.order-2
              p.mb-0 Este proceso permite consultar el estado de los pedidos, identificar retrasos y registrar novedades que puedan afectar la distribución de mercancías. Para realizar el seguimiento, las organizaciones utilizan registros operativos, sistemas de información logística, plataformas de gestión del transporte (TMS, por sus siglas en inglés, <em>Transportation Management System</em>) y herramientas de geolocalización que facilitan la actualización de los datos.

        p.mb-0 La información recopilada permite evaluar el cumplimiento de las actividades programadas y tomar decisiones oportunas ante situaciones que afecten el despacho.

    .container
      .row.mb-3.justify-content-center.align-items-center.p-lg-4.p-3
        .col-lg-10.col-md-12.mb-0.p-0
          .row.justify-content-end.align-items-center.bg-fondo-08
            .col-xl-4.d-none.d-xl-flex.p-0
              figure
                img(src="@/assets/curso/tema5/img-bg.png", alt="").mx-auto
            .col-lg-12.col-xl-8.p-4
              h4 Ejemplo aplicado
              p.mb-0 Una empresa distribuidora utiliza una plataforma de seguimiento para consultar el estado de sus envíos. Cuando identifica un retraso, registra la novedad, coordina las acciones necesarias con el transportador y actualiza la información del pedido para facilitar su gestión.

    separador
    
    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.2 Indicadores de control
    
    .bg-full-width.bg-fondo-03.px-5.py-4
      img(src="@/assets/curso/tema5/img04.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Los indicadores de control son medidas que permiten evaluar el desempeño de las operaciones de despacho mediante información cuantitativa. Su aplicación facilita la comparación de resultados, la identificación de desviaciones y el establecimiento de acciones de mejora. 

    p.mb-4 En la tabla a continuación, se enuncian los indicadores de control utilizados en el despacho de mercancías:

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 5.
          span Indicadores de control del despacho de mercancías
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th(style="width: 30%") Indicador
                th Descripción
            tbody
              tr
                td Entregas oportunas
                td Porcentaje de entregas realizadas dentro del plazo establecido.
              tr
                td Cumplimiento de pedidos
                td Porcentaje de pedidos atendidos conforme a los requisitos definidos.
              tr
                td Entregas completas
                td Porcentaje de entregas que incluyen todas las unidades solicitadas.
              tr
                td Índice de devoluciones
                td Porcentaje de pedidos devueltos respecto al total de pedidos entregados o despachados, según el criterio definido.
              tr
                td Tiempo promedio de despacho
                td Duración promedio del proceso de despacho, según los puntos de inicio y finalización establecidos.
              tr
                td Tiempo promedio de entrega
                td Tiempo promedio transcurrido desde la salida del envío hasta su recepción.
              tr
                td Porcentaje de novedades
                td Proporción de operaciones que presentan incidencias durante el despacho o la distribución.




    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-10.col-md-12
        .cajon.bg-color-04.p-4
          p.mb-0 Para garantizar resultados confiables, cada indicador debe contar con una fórmula de cálculo, una fuente de información, una periodicidad de medición y una meta definida. El análisis de los resultados permite identificar tendencias, comparar el desempeño con las metas y establecer oportunidades de mejora.


    .bg-fondo-11.px-lg-5.px-4.py-lg-4.py-2.mb-5
      .container
        .row.justify-content-center.align-items-center.mb-0
          .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
            figure
              img(src="@/assets/curso/tema1/img39.png", data-aos="zoom-in", alt="").w-md-75-img.mx-auto
          .col-lg-9.order-2.order-lg-1.col-md-12.mb-4.mb-lg-0.p-lg-4.p-3.bg-color-white.br-15
            .tarjeta.br-15.p-lg-4.p-2.mb-0.h-100
              h4 Ejemplo aplicado
              p.mb-0 Una empresa comercializadora establece una meta de entregas oportunas del 95 %. Al finalizar el mes, identifica que realizó 180 entregas dentro del plazo establecido, de un total de 200.

    .container
      .row.mb-lg-4.mb-4.justify-content-center.align-items-center
        .col-lg-12.col-md-12
          .row.align-items-center.bg-color-c1.p-4.br-15
            .col-lg-auto.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema5/img05.svg", style="max-width: 150px").mx-auto
            .col-lg.order-2
              p.mb-2(data-aos="fade-right") El indicador se calcula así: 
              p.mb-0 <b>Entregas oportunas = (180 ÷ 200) × 100 = 90 %</b>
              p.mb-0 El resultado evidencia una diferencia de cinco puntos porcentuales frente a la meta, por lo que la organización debe analizar las causas de los retrasos y establecer acciones de mejora.


    separador
    
    #t_5_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.3 Acciones correctivas y preventivas

      
    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img06.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 Las acciones correctivas y preventivas permiten gestionar problemas y riesgos que pueden afectar el cumplimiento de los procedimientos de despacho.

        .container
          .row.align-items-center.bg-fondo-07.br-15.mb-4.p-3
            .col-lg-auto.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema5/img07.svg", style="max-width: 150px").mx-auto
            .col-lg.order-2
              p.mb-0 Las acciones correctivas buscan eliminar las causas de una no conformidad identificada para evitar que vuelva a presentarse. Las acciones preventivas se orientan a controlar riesgos potenciales antes de que generen incumplimientos. 

        p.mb-0 En la siguiente tabla comparativa, podrá identificar y diferenciar ambos conceptos y relacionarlos con situaciones propias de la operación logística. 


    .row.mb-4.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 6.
          span Acciones correctivas y preventivas en el despacho de mercancías
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th(style="width: 24%") Aspecto
                th(style="width: 38%") Acciones correctivas
                th(style="width: 38%") Acciones preventivas
            tbody
              tr
                td Finalidad
                td Eliminar las causas de problemas identificados.
                td Controlar riesgos potenciales para evitar que ocurran fallas o incumplimientos.
              tr
                td Momento de aplicación
                td Después de identificar una no conformidad.
                td Antes de que se presente una no conformidad o desviación.
              tr
                td Situación logística
                td Errores recurrentes en las cantidades despachadas.
                td Incremento proyectado en el volumen de pedidos con riesgo de errores de alistamiento.
              tr
                td Ejemplo de acción
                td Analizar la causa de los errores y modificar el procedimiento de verificación.
                td Capacitar al personal e implementar controles periódicos previos al despacho.
              tr
                td Resultado esperado
                td Evitar la repetición de la no conformidad.
                td Prevenir la ocurrencia de fallas y asegurar el cumplimiento de la operación.


    .row.mb-lg-3.mb-4.justify-content-center.align-items-center
      .col-lg-10.col-md-12.mb-0
        p.mb-0 La aplicación de estas acciones requiere identificar las causas o los riesgos, definir responsables, establecer plazos y verificar su eficacia.


    .container
      .row.mb-3.justify-content-center.align-items-center.p-lg-4.p-3
        .col-lg-10.col-md-12.mb-0.p-0
          .row.justify-content-end.align-items-center.bg-fondo-08
            .col-xl-4.d-none.d-xl-flex.p-0
              figure
                img(src="@/assets/curso/tema5/img-bg.png", alt="").mx-auto
            .col-lg-12.col-xl-8.p-4
              h4 Ejemplo aplicado
              p.mb-0 Una empresa distribuidora identifica errores recurrentes en las cantidades despachadas. Después de analizar sus causas, ajusta el procedimiento de verificación y capacita al personal responsable. Adicionalmente, establece controles periódicos para identificar posibles fallas antes de que afecten nuevas operaciones. 

    separador
    
    #t_5_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.4 Innovación en los procesos de despacho


    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-flex
        img(src="@/assets/curso/tema5/img08.svg", style="max-width: 150px").mx-auto
      .col-lg
        p.mb-3 La innovación en los procesos de despacho consiste en incorporar tecnologías, métodos y soluciones que contribuyan a mejorar la eficiencia, la trazabilidad y la calidad de las operaciones logísticas.
        p.mb-0 Su aplicación puede comprender la automatización de actividades, la digitalización de registros, la optimización de rutas y la utilización de sistemas de información para fortalecer el seguimiento y control.

    
    p.mb-4 La innovación permite mejorar diferentes actividades del despacho mediante soluciones tecnológicas y organizacionales. A continuación, se presentan algunas de sus principales aplicaciones.

    
    .bg-full-width.bg-fondo-3.px-5.py-5.mb-4
      SlyderA(tipo="b").bg-color-white.p-4.tarjeta
        .row.justify-content-center.align-items-center.p-4
          .col-lg-7.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2
            figure
              img(src="@/assets/curso/tema5/img09.png", data-aos="zoom-in").mx-auto.w-sm-75
          .col-lg-5.order-1.order-lg-1.mb-4.mb-lg-0
            h5 Automatización de operaciones
            p.mb-0 Incorpora equipos y sistemas que facilitan actividades repetitivas, como la clasificación, movilización y organización de mercancías. Estas soluciones permiten reducir los tiempos de ejecución, minimizar errores humanos y mejorar la productividad. Su implementación también contribuye a optimizar el uso de los recursos disponibles.

        .row.justify-content-center.align-items-center.p-4
          .col-lg-7.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2
            figure
              img(src="@/assets/curso/tema5/img11.png", data-aos="zoom-in").mx-auto.w-sm-75
          .col-lg-5.order-1.order-lg-1.mb-4.mb-lg-0
            h5 Digitalización de documentos
            p.mb-0 Permite registrar y gestionar órdenes, comprobantes y novedades mediante herramientas digitales, reduciendo el uso de documentos impresos. Facilita el almacenamiento, la consulta y el intercambio de información entre las áreas involucradas. Además, mejora la trazabilidad documental y disminuye los errores asociados al registro manual.

        .row.justify-content-center.align-items-center.p-4
          .col-lg-7.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2
            figure
              img(src="@/assets/curso/tema5/img12.png", data-aos="zoom-in").mx-auto.w-sm-75
          .col-lg-5.order-1.order-lg-1.mb-4.mb-lg-0
            h5 Seguimiento de mercancías
            p.mb-0 Integra sistemas de información, identificación automática y geolocalización para facilitar la trazabilidad de los envíos. Permite conocer la ubicación y el estado de los productos durante las diferentes etapas del proceso logístico. También facilita la detección de novedades y la comunicación oportuna con los clientes.

        .row.justify-content-center.align-items-center.p-4
          .col-lg-7.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2
            figure
              img(src="@/assets/curso/tema5/img13.png", data-aos="zoom-in").mx-auto.w-sm-75
          .col-lg-5.order-1.order-lg-1.mb-4.mb-lg-0
            h5 Optimización de rutas
            p.mb-0 Utiliza herramientas de planificación para organizar recorridos, aprovechar la capacidad de transporte y mejorar los tiempos de entrega. Considera factores como las distancias, el tráfico, las restricciones viales y los horarios de recepción. Esto contribuye a reducir el consumo de combustible y los costos operativos.

        .row.justify-content-center.align-items-center.p-4
          .col-lg-7.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2
            figure
              img(src="@/assets/curso/tema5/img14.png", data-aos="zoom-in").mx-auto.w-sm-75
          .col-lg-5.order-1.order-lg-1.mb-4.mb-lg-0
            h5 Análisis de datos
            p.mb-0 Emplea información de las operaciones e indicadores logísticos para identificar desviaciones y apoyar la toma de decisiones. Permite evaluar el cumplimiento de las entregas, los niveles de inventario, los costos y la productividad. Con estos resultados, es posible detectar oportunidades de mejora y establecer acciones correctivas para aumentar la eficiencia.
           



    p.mb-4 La incorporación de estas soluciones contribuye a mejorar el control de las operaciones, reducir errores y fortalecer la capacidad de respuesta de la organización.

    
    .bg-fondo-11.px-lg-5.px-4.py-lg-4.py-2.mb-4
      .container
        .row.justify-content-center.align-items-center.mb-0
          .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
            figure
              img(src="@/assets/curso/tema1/img39.png", data-aos="zoom-in", alt="").w-md-75-img.mx-auto
          .col-lg-9.order-2.order-lg-1.col-md-12.mb-4.mb-lg-0.p-lg-4.p-3.bg-color-white.br-15
            .tarjeta.br-15.p-lg-4.p-2.mb-0.h-100
              h4 Ejemplo aplicado
              p.mb-0 Una empresa distribuidora implementa un sistema digital para registrar las salidas de mercancías y realizar seguimiento a los vehículos. La información recopilada permite identificar retrasos, actualizar el estado de los pedidos y ajustar la programación de las entregas.

    separador
    
    #t_5_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.5 Buenas prácticas para la mejora continua

    .bloque-texto-g.bg-color-10.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/img15.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La mejora continua consiste en evaluar periódicamente los procesos para identificar oportunidades de optimización e implementar acciones que contribuyan al cumplimiento de los objetivos organizacionales. En el despacho de mercancías, este enfoque requiere analizar los resultados de los indicadores, gestionar las novedades y fortalecer los procedimientos técnicos.

    p.mb-4 Entre las principales buenas prácticas se encuentran:


    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-2.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img16.png", data-aos="zoom-in").mx-auto.w-md-75
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        .bg-fondo-17.px-4.py-4.mb-2
          ul.lista-ul.mb-0
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Estandarización:] mantener procedimientos claros y actualizados.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Seguimiento de indicadores:] evaluar periódicamente el desempeño de las operaciones.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Gestión de novedades:] registrar y analizar las situaciones que afectan el despacho.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Formación del personal:] fortalecer las competencias técnicas y operativas.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Mantenimiento de equipos:] garantizar condiciones adecuadas de funcionamiento.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Actualización tecnológica:] incorporar herramientas que respondan a las necesidades de la operación.
            li.mb-0
              i.fas.fa-circle.circle-secundario
              span #[b Participación del personal:] promover propuestas de mejora a partir de la experiencia en las actividades logísticas.

        p.mb-0 Estas prácticas pueden articularse mediante el ciclo PHVA (planear, hacer, verificar y actuar), que permite organizar las acciones de mejora y evaluar sus resultados.


    .container
      .row.mb-3.justify-content-center.align-items-center.p-lg-4.p-3
        .col-lg-10.col-md-12.mb-0.p-0
          .row.justify-content-end.align-items-center.bg-fondo-08
            .col-xl-4.d-none.d-xl-flex.p-0
              figure
                img(src="@/assets/curso/tema5/img-bg.png", alt="").mx-auto
            .col-lg-12.col-xl-8.p-4
              h4 Ejemplo aplicado
              p.mb-0 Una empresa comercializadora identifica un incremento en los tiempos de cargue. Para mejorar el proceso, analiza las causas, reorganiza la distribución de las mercancías en la zona de despacho y capacita al personal. Posteriormente, mide nuevamente los tiempos para determinar la eficacia de los ajustes realizados.


    .row.align-items-center.justify-content-center(data-aos="fade-right")
      .col-lg-10.mx-auto
        .tarjeta.bg-fondo-20.p-3.p-md-4.mb-5
          .row.justify-content-around.align-items-center.p-2
            .col-6.col-sm-4.col-md-3.col-lg-2.mb-3.mb-md-0.mx-auto.mx-md-0.text-center.d-none.d-lg-flex.order-3
              img(src="@/assets/curso/tema5/img21.png", style="max-width: 140px; margin-bottom: -15px; margin-top: -10px;").mx-auto
            .col-12.col-md-12.col-lg-7.col-xl-8.mb-3.mb-md-2.order-1
              h4.mb-2 Video sugerido. Mejora continua en logística: reduce costos y elimina errores (PHVA, <em>Lean</em>, <em>Kaizen</em>)
              p.mb-0 Para complementar los conocimientos sobre el seguimiento, control y mejora de las operaciones logísticas, se invita a consultar el siguiente video:
            .col-12.col-md-auto.text-start.text-md-start.text-lg-center.order-2
              a.boton.color-acento-botones(:href="'https://www.youtube.com/watch?v=tBj5q8002SA'" target="_blank")
                span Ir al recurso

        .tarjeta.bg-fondo-21.p-3.p-md-4.mb-5
          .row.justify-content-around.align-items-center.p-2
            .col-12.col-md-12.col-lg-7.col-xl-8.mb-3.mb-md-2.order-2.order-md-1.order-lg-2
              h4.mb-2 Lectura sugerida. Modelos de gestión logística y de la cadena de suministro. Mejora continua
              p.mb-0 Para ampliar los conocimientos relacionados con el control y la mejora de los procesos logísticos, se recomienda consultar el siguiente documento:
            .col-12.col-md-auto.text-start.text-md-start.text-lg-center.order-3.order-md-2.order-lg-3
              a.boton.color-acento-botones(:href="'https://www.centro-virtual.com/recursos/biblioteca/pdf/logistica/unidad2_pdf1.pdf'" target="_blank")
                span Ir al recurso
            .col-6.col-sm-4.col-md-3.col-lg-2.mb-3.mb-md-0.mx-auto.mx-md-0.text-center.order-1.order-md-3.d-none.d-lg-flex.order-lg-1
              img(src="@/assets/curso/tema5/img23.png", style="max-width: 160px; margin-bottom: -15px; margin-top: -10px;").mx-auto


    .container
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10
          .row.bg-fondo-22.align-items-center.justify-content-center.br-15.p-0
            .col-md-8.col-lg-5.mb-3.mb-lg-0.order-2.order-md-2.order-lg-2.p-0
              figure
                img(src="@/assets/curso/tema4/img11.png", data-aos="fade-right").mx-auto.w-md-75-img
            .col-lg-6.order-1.order-md-1.order-lg-1.p-4.p-lg-4
              p(data-aos="fade-left").mb-4 Para consolidar los conocimientos sobre los procedimientos de verificación, el seguimiento de indicadores y la mejora continua, se invita a consultar el pódcast:
              TarjetaAudio.color-acento-contenido.bg-color-white.mb-0(
                texto="Verificación y control del despacho de mercancías"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast2.mp3')"
              )

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
  }),
}
</script>

<style lang="sass"></style>
