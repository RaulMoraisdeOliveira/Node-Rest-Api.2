import UserController from './controllers/UserController.js';
import ProductsController from './controllers/ProductController.js';

const routes = [{
  endpoint: '/users',
  handler: UserController.index
}, {
  endpoint: '/products',
  handler: ProductsController.index
}];

export default routes;
