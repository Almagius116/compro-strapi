"use strict";

/**
 * blog-and-news-page router
 */

const { createCoreRouter } = require("@strapi/strapi").factories;

module.exports = createCoreRouter(
  "api::blog-and-news-page.blog-and-news-page",
  {
    config: {
      find: {
        middlewares: ["api::blog-and-news-page.blog-and-news-page-populate"],
      },
    },
  }
);
