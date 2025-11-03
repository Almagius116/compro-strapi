"use strict";

/**
 * `global-populate` middleware
 */

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  const populate = {
    header: {
      populate: { logo: { populate: { image: "true" } }, navItems: "true" },
    },
    footer: {
      populate: {
        brand: "true",
        quickLinks: { populate: { links: "true" } },
        contact: { populate: { contact: "true" } },
      },
    },
  };
  return async (ctx, next) => {
    console.dir(ctx.query, { depth: null });
    ctx.query.populate = populate;
    strapi.log.info("In global-populate middleware.");

    await next();
  };
};
