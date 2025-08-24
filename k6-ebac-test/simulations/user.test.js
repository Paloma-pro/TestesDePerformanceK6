import { group } from 'k6';
import data from '../data/usuarios.json';
import Login from '../request/login.request';
import User from '../request/user.request';
import Product from '../request/produto.request';
import Customer from '../request/cliente.request';

export const options = {
  stages: [
    {duration: '10s', target: 10},
    {duration: '5s', target: 50},
    {duration: '10s', target: 10},
    {duration: '5s', target: 0}
  ],
  thresholds: {
    http_req_duration: ['p(99) < 1000']
  }
};

export default function () {

  let login = new Login()
  let user = new User()
  let product = new Product()
  let customer = new Customer()

  group('login and get token', ()=>{
    login.access(data.usuarioOk.user, data.usuarioOk.pass)
  })

  const token = login.getToken()

  group('list users', ()=>{
    user.list(token)
  })

  group('list products', ()=>{
    product.list(token)
  })

  group('list customers', ()=>{
    customer.list(token)
  })

}