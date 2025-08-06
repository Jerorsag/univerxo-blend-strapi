/**
 * `landing-page-populate` middleware
 */

const populate = {
  blocks: {
    on: {
      'blocks.hero': {
        populate: {
          links: true,
          imagen: {
            fields: ['alternativeText', 'url'],
          },
          tagImagen: true,
          tagEncabezado: true,
          tagsConfianza: true,
        },
      },
      // otros bloques si los tienes
    },
  },
};

export default (config, { strapi }) => {
  return async (ctx, next) => {
    // Solo para debugging:
    console.dir(ctx.query, { depth: null });

    ctx.query.populate = populate;

    strapi.log.info('In landing-page-populate middleware.');
    await next();
  };
};