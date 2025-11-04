import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { App } from './app/app';
import { ShopComponent } from './app/shop/shop.component';
import { CartDetailComponent } from './app/shop/cartDetail.component';
import { CheckoutComponent } from './app/shop/checkout.component';
import { ShopFirstGuard } from './app/shopFirst.guard';

import { ProductRepository } from './app/model/product.repository';
import { StaticDataSource } from './app/model/static.datasource';
import { RestDataSource } from './app/model/rest.datasource';
import { Cart } from './app/model/cart.model';
import { Order } from './app/model/order.model';
import { OrderRepository } from './app/model/order.repository';
import { AuthService } from './app/model/auth.service';
import { AuthGuard } from './app/admin/auth.guard';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    ProductRepository,
    Cart,
    Order,
    OrderRepository,
    { provide: StaticDataSource, useClass: RestDataSource },
    RestDataSource,
    AuthService,

    provideRouter([
      { path: 'shop', component: ShopComponent, canActivate: [ShopFirstGuard] },
      { path: 'cart', component: CartDetailComponent, canActivate: [ShopFirstGuard] },
      { path: 'checkout', component: CheckoutComponent, canActivate: [ShopFirstGuard] },
      {
        path: 'admin',
        canActivate: [ShopFirstGuard],
        loadChildren: () => import('./app/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
      { path: '**', redirectTo: '/shop' },
    ]),
    ShopFirstGuard,
    AuthGuard,
  ],
});
