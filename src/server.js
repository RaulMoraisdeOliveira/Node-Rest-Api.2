import http from 'node:http';
import url from 'node:url';

import routes from './routes.js';
import errors from './errors.js';

http.createServer(function (request, response) {

  const parsed_url = url.parse(request.url);
  console.log(parsed_url);

  const router = routes.find(function (route) {
    return parsed_url.pathname === route.endpoint;
  });

  if (router) {
    router.handler(response);;
    return;
  }

  errors.notFound(response);
}).listen(3000);