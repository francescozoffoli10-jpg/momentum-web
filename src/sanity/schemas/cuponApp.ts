// Sanity schema: Cupón del APP
//
// Esto NO sale en el website. Es contenido del app de Momentum (el que reemplaza
// a Lealto) y por eso vive en su propia sección del CMS, rotulada "📱 App
// Momentum", separada de Tenants y Eventos, que sí son del sitio.
//
// Vive en el MISMO dataset que los tenants a propósito: un cupón tiene que
// apuntar a un local de verdad, y Sanity no referencia entre datasets. Ponerlo
// aparte obligaría a volver a escribir la lista de locales a mano, y esa copia
// se desincroniza el primer día.
//
// El app lo lee con sync/sanity.mjs del repo momentum-app y lo baja a las tablas
// `cupones` y `cupones_locales` de Supabase.

export const cuponApp = {
  name: 'cuponApp',
  title: 'Cupón del app 🚧 (en desarrollo)',
  type: 'document',
  groups: [
    { name: 'que',     title: 'Qué ofrece', default: true },
    { name: 'donde',   title: 'Dónde vale' },
    { name: 'cuando',  title: 'Vigencia'   },
    { name: 'limites', title: 'Límites'    },
  ],
  fields: [
    {
      // Un cartel arriba del formulario. Es un campo de sólo lectura que no
      // guarda nada: existe para que quien abra esto por error entienda en dos
      // segundos qué es y no lo confunda con contenido del website.
      name: 'aviso', title: '🚧 Esto es del APP, no del website',
      type: 'string',
      readOnly: true,
      initialValue: 'App Momentum en desarrollo — todavía no está publicada. Nada de acá sale en momentumcostarica.com.',
      description:
        'Esta sección alimenta el app de Momentum, que está EN DESARROLLO y todavía no se ha lanzado. ' +
        'Nada de lo que se cargue acá aparece en el website. Si no sabés qué es esto, no lo toqués: ' +
        'preguntale a Francesco antes de crear, editar o borrar.',
      group: 'que',
    },
    {
      name: 'site', title: 'Sede',
      description: 'En cuál centro aparece el cupón dentro del app.',
      type: 'string',
      group: 'que',
      options: {
        list: [
          { title: 'Lindora', value: 'lindora' },
          { title: 'Escazú',  value: 'escazu'  },
          { title: 'Pinares', value: 'pinares' },
        ],
      },
      validation: (R: any) => R.required(),
    },
    {
      name: 'titulo', title: 'Título',
      description: 'Lo que la persona lee primero. Corto: "Segundo café al 50%".',
      type: 'string',
      group: 'que',
      validation: (R: any) => R.required().max(80),
    },
    {
      name: 'condiciones', title: 'Condiciones',
      description: 'La letra pequeña, en palabras normales. Sale completa en la ficha.',
      type: 'text',
      rows: 3,
      group: 'que',
    },
    {
      name: 'imagen', title: 'Imagen',
      type: 'image',
      options: { hotspot: true },
      group: 'que',
    },

    {
      name: 'local', title: 'Local que lo da',
      description: 'El que aparece en la lista, arriba del título. Tiene que ser de la misma sede.',
      type: 'reference',
      to: [{ type: 'tenant' }],
      group: 'donde',
      options: {
        filter: ({ document }: any) => ({
          filter: 'site == $site',
          params: { site: document?.site ?? '' },
        }),
      },
      validation: (R: any) => R.required(),
    },
    {
      name: 'sucursales', title: 'Sucursales donde se puede canjear',
      description:
        'Dejalo vacío si sólo vale en el local de arriba. Llenalo cuando la marca ' +
        'tenga varios locales: el app le pide a la persona que elija en cuál lo va a usar.',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tenant' }] }],
      group: 'donde',
      options: {
        filter: ({ document }: any) => ({
          filter: 'site == $site',
          params: { site: document?.site ?? '' },
        }),
      },
    },

    {
      name: 'desde', title: 'Desde',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      group: 'cuando',
      validation: (R: any) => R.required(),
    },
    {
      name: 'hasta', title: 'Hasta',
      description: 'El último día en que vale. Ese día todavía sirve, hasta la noche.',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      group: 'cuando',
      validation: (R: any) =>
        R.required().min(R.valueOfField('desde')).error('No puede terminar antes de empezar'),
    },
    {
      name: 'activo', title: 'Activo',
      description: 'Apagalo para esconderlo del app sin borrarlo.',
      type: 'boolean',
      initialValue: true,
      group: 'cuando',
    },

    {
      name: 'limiteUsuario', title: 'Veces por persona',
      type: 'number',
      initialValue: 1,
      group: 'limites',
      validation: (R: any) => R.required().integer().min(1),
    },
    {
      name: 'limiteTotal', title: 'Tope total (opcional)',
      description: 'Cuántos canjes se permiten en total. Vacío = sin tope.',
      type: 'number',
      group: 'limites',
      validation: (R: any) => R.integer().min(1),
    },
  ],

  preview: {
    select: { title: 'titulo', local: 'local.name', site: 'site', hasta: 'hasta', media: 'imagen' },
    prepare({ title, local, site, hasta, media }: any) {
      const sede = { lindora: 'Lindora', escazu: 'Escazú', pinares: 'Pinares' }[site] ?? site;
      return {
        title,
        subtitle: [local, sede, hasta ? `hasta ${hasta}` : null].filter(Boolean).join(' · '),
        media,
      };
    },
  },
};
