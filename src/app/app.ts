import { Component, signal } from '@angular/core';
import { Home } from '../pages/home/home';
import { Navbar } from '../pages/navbar/navbar';
import { SearchProduct } from '../pages/search-product/search-product';
import { Product } from '../pages/product/product';
import { AboutUs } from '../pages/about-us/about-us';
import { ShopTheLock } from '../pages/shop-the-lock/shop-the-lock';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Home,
    SearchProduct,
    Product,
    AboutUs,
    ShopTheLock
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ecom-paranora');
}
