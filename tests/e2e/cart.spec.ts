import { test, expect } from '@playwright/test';
import { handleCookies } from '../../utils/pageUtils';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartModal } from '../../pages/CartModal';
import { CartPage } from '../../pages/CartPage';

test.describe('Cart functionality (POM)', () => {
  let modal: CartModal;
  let cartPage: CartPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
    await handleCookies(page);
    productsPage = new ProductsPage(page);
    modal = new CartModal(page);
    cartPage = new CartPage(page);
  });

  test('Add product to cart and verify', async ({ page }) => {
    const productName = await productsPage.addProductToCartByIndex(0);

    await modal.waitForVisible();
    await modal.goToCart();

    await cartPage.expectProductCount(1);
    const cartName = await cartPage.getProductNameByIndex(0);

    expect(cartName).toContain(productName);
  });

  test('Update quantity and remove product', async ({ page }) => {
    const first = await productsPage.addProductToCartByIndex(0);
    await modal.waitForVisible();
    await modal.continueShopping();

    const second = await productsPage.addProductToCartByIndex(1);
    await modal.waitForVisible();
    await modal.goToCart();

    await cartPage.expectProductCount(2);

    await cartPage.removeProductByIndex(0);
    await cartPage.expectProductCount(1);
    await cartPage.expectProductRemoved(first);
  });
});
