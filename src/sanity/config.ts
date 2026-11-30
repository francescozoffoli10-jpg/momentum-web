// @ts-nocheck
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'REPLACE_ME'
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET   ?? 'production'

export default defineConfig({
  name:    'momentum-studio',
  title:   'Momentum CMS',
  basePath: '/studio',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Momentum')
          .items([

            // ── Lindora ──────────────────────────────────────────────────────
            S.listItem().title('🍽 Lindora')
              .child(
                S.list().title('Lindora').items([
                  S.listItem().title('Tenants — Lindora')
                    .child(S.documentList().title('Tenants Lindora').filter('_type == "tenant" && site == "lindora"')),
                  S.listItem().title('📅 Eventos — Lindora')
                    .child(S.documentList().title('Eventos Lindora').filter('_type == "siteEvent" && site == "lindora"').defaultOrdering([{ field: 'date', direction: 'desc' }])),
                ])
              ),

            // ── Pinares ──────────────────────────────────────────────────────
            S.listItem().title('🌿 Pinares')
              .child(
                S.list().title('Pinares').items([
                  S.listItem().title('Tenants — Pinares')
                    .child(S.documentList().title('Tenants Pinares').filter('_type == "tenant" && site == "pinares"')),
                  S.listItem().title('📅 Eventos — Pinares')
                    .child(S.documentList().title('Eventos Pinares').filter('_type == "siteEvent" && site == "pinares"').defaultOrdering([{ field: 'date', direction: 'desc' }])),
                  S.divider(),
                  S.listItem().title('🎭 Teatro — Funciones (Cartelera)')
                    .child(
                      S.documentList()
                        .title('Funciones')
                        .filter('_type == "teatroShow"')
                        .defaultOrdering([{ field: 'order', direction: 'asc' }])
                    ),
                  S.listItem()
                    .title('⚙️ Teatro — Logo, fotos y configuración')
                    .id('teatroConfig')
                    .child(
                      S.document()
                        .schemaType('teatroConfig')
                        .documentId('teatro-config')
                    ),
                ])
              ),

            // ── Escazú ───────────────────────────────────────────────────────
            S.listItem().title('🏙 Escazú')
              .child(
                S.list().title('Escazú').items([
                  S.listItem().title('Tenants — Escazú')
                    .child(S.documentList().title('Tenants Escazú').filter('_type == "tenant" && site == "escazu"')),
                ])
              ),

            // ── App Momentum ─────────────────────────────────────────────────
            // SEPARADO a propósito. Nada de acá sale en el website: es contenido
            // del app que reemplaza a Lealto. Va al final y con divisor para que
            // quien edita el sitio no lo confunda con Tenants o Eventos.
            S.divider(),
            S.listItem().title('🚧 NO TOCAR · App en desarrollo (no sale en el sitio)')
              .child(
                S.list().title('🚧 App Momentum — en desarrollo').items([
                  S.listItem().title('🎟 Cupones — Lindora')
                    .child(S.documentList().title('Cupones Lindora · app en desarrollo')
                      .filter('_type == "cuponApp" && site == "lindora"')
                      .defaultOrdering([{ field: 'hasta', direction: 'asc' }])),
                  S.listItem().title('🎟 Cupones — Escazú')
                    .child(S.documentList().title('Cupones Escazú · app en desarrollo')
                      .filter('_type == "cuponApp" && site == "escazu"')
                      .defaultOrdering([{ field: 'hasta', direction: 'asc' }])),
                  S.listItem().title('🎟 Cupones — Pinares')
                    .child(S.documentList().title('Cupones Pinares · app en desarrollo')
                      .filter('_type == "cuponApp" && site == "pinares"')
                      .defaultOrdering([{ field: 'hasta', direction: 'asc' }])),
                ])
              ),

          ]),
    }),
    visionTool(),
  ],

  schema: { types: schemaTypes },
})
