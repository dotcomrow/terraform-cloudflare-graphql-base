// export default {
//   Query: {
//     pokemon: async (_parent, { id }, env) => {
//       const result = await fetch(
//         new Request(`https://pokeapi.co/api/v2/pokemon/${id}`),
//         {
//           // @ts-expect-error
//           cf: {
//             // Always cache this fetch regardless of content type
//             // for a max of 1 min before revalidating the resource
//             cacheTtl: 50,
//             cacheEverything: true,
//           },
//         }
//       );
//       return await result.json();
//     },
//     ecomm: async (_parent, {  }, env) => {
//       return await env.bigQueryGraphQLConnector.query(`SELECT * FROM \`bigquery-public-data.google_analytics_sample.ga_sessions_20170801\` LIMIT 1000`);
//     },
//   },
// }

import { mergeResolvers } from '@graphql-tools/merge';
// import * as AdminUserAdmin from '../modules/auth/graphql/types/AdminUser/AdminUser.admin.resolvers.js'
// import * as AttributeAdmin from '../modules/catalog/graphql/types/Attribute/Attribute.admin.resolvers.js'
// import * as CategoryAdmin from '../modules/catalog/graphql/types/Category/Category.admin.resolvers.js'
// import * as CollectionAdmin from '../modules/catalog/graphql/types/Collection/Collection.admin.resolvers.js'
// import * as InventoryAdmin from '../modules/catalog/graphql/types/Product/Inventory/Inventory.admin.resolvers.js'
// import * as ProductAdmin from '../modules/catalog/graphql/types/Product/Product.admin.resolvers.js'
// import * as CustomerAdmin from '../modules/customer/graphql/types/Customer/Customer.admin.resolvers.js'
// import * as CustomerGroupAdmin from '../modules/customer/graphql/types/CustomerGroup/CustomerGroup.admin.resolvers.js'
// import * as BestSellerAdmin from '../modules/oms/graphql/types/BestSeller/BestSeller.admin.resolvers.js'
// import * as CarrierAdmin from '../modules/oms/graphql/types/Carrier/Carrier.admin.resolvers.js'
// import * as OrderAdmin from '../modules/oms/graphql/types/Order/Order.admin.resolvers.js'
// import * as PaypalSettingAdmin from '../modules/paypal/graphql/types/PaypalSetting/PaypalSetting.admin.resolvers.js'
// import * as CouponAdmin from '../modules/promotion/graphql/types/Coupon/Coupon.admin.resolvers.js'
// import * as StripeSettingAdmin from '../modules/stripe/graphql/types/StripeSetting/StripeSetting.admin.resolvers.js'
// import * as TaxSettingAdmin from '../modules/tax/graphql/types/TaxSetting/TaxSetting.admin.resolvers.js'
// import * as PaymentTransactionAdmin from '../modules/oms/graphql/types/PaymentTransaction/PaymentTransaction.admin.resolvers.js'
// import * as TaxClassAdmin from '../modules/tax/graphql/types/TaxClass/TaxClass.admin.resolvers.js'

import * as Country from '../modules/base/graphql/types/Country/Country.resolvers.js'
// import * as Currency from '../modules/base/graphql/types/Currency/Currency.resolvers.js'
// import * as DateTime from '../modules/base/graphql/types/DateTime/DateTime.resolvers.js'
// import * as Province from '../modules/base/graphql/types/Province/Province.resolvers.js'
// import * as Timezone from '../modules/base/graphql/types/Timezone/Timezone.resolvers.js'
// import * as Url from '../modules/base/graphql/types/Url/Url.resolvers.js'
// import * as Attribute from '../modules/catalog/graphql/types/Attribute/Attribute.resolvers.js'
// import * as Category from '../modules/catalog/graphql/types/Category/Category.resolvers.js'
// import * as Collection from '../modules/catalog/graphql/types/Collection/Collection.resolvers.js'
// import * as FeaturedProduct from '../modules/catalog/graphql/types/FeaturedProduct/FeaturedProduct.resolvers.js'
// import * as ProductAttribute from '../modules/catalog/graphql/types/Product/Attribute/ProductAttribute.resolvers.js'
// import * as CustomOption from '../modules/catalog/graphql/types/Product/CustomOption/CustomOption.resolvers.js'
// import * as ProductImage from '../modules/catalog/graphql/types/Product/Image/ProductImage.resolvers.js'
// import * as Inventory from '../modules/catalog/graphql/types/Product/Inventory/Inventory.resolvers.js'
// import * as ProductPrice from '../modules/catalog/graphql/types/Product/Price/ProductPrice.resolvers.js'
// import * as Variant from '../modules/catalog/graphql/types/Product/Variant/Variant.resolvers.js'
// import * as Product from '../modules/catalog/graphql/types/Product/Product.resolvers.js'
// import * as Cart from '../modules/checkout/graphql/types/Cart/Cart.resolvers.js'
// import * as Checkout from '../modules/checkout/graphql/types/Checkout/Checkout.resolvers.js'
// import * as DateResolver from '../modules/checkout/graphql/types/Date/Date.resolvers.js'
// import * as Price from '../modules/checkout/graphql/types/Price/Price.resolvers.js'
// import * as ShippingMethod from '../modules/checkout/graphql/types/ShippingMethod/ShippingMethod.resolvers.js'
// import * as ShippingZone from '../modules/checkout/graphql/types/ShippingZone/ShippingZone.resolvers.js'
// import * as Weight from '../modules/checkout/graphql/types/Weight/Weight.resolvers.js'
// import * as CmsPage from '../modules/cms/graphql/types/CmsPage/CmsPage.resolvers.js'
// import * as Menu from '../modules/cms/graphql/types/Menu/Menu.resolvers.js'
// import * as PageInfo from '../modules/cms/graphql/types/PageInfo/PageInfo.resolvers.js'
// import * as ThemeConfig from '../modules/cms/graphql/types/ThemeConfig/ThemeConfig.resolvers.js'
// import * as CODSetting from '../modules/cod/graphql/types/CODSetting/CODSetting.resolvers.js'
// import * as Customer from '../modules/customer/graphql/types/Customer/Customer.resolvers.js'
// import * as CustomerSetting from '../modules/customer/graphql/types/Customer/CustomerSetting.resolvers.js'
// import * as CustomerGroup from '../modules/customer/graphql/types/CustomerGroup/CustomerGroup.resolvers.js'
// import * as Order from '../modules/oms/graphql/types/Order/Order.resolvers.js'
// import * as Status from '../modules/oms/graphql/types/Status/Status.resolvers.js'
// import * as PaypalSetting from '../modules/paypal/graphql/types/PaypalSetting/PaypalSetting.resolvers.js'
// import * as Coupon from '../modules/promotion/graphql/types/Coupon/Coupon.resolvers.js'
// import * as Setting from '../modules/setting/graphql/types/Setting/Setting.resolvers.js'
// import * as ShippingSetting from '../modules/setting/graphql/types/ShippingSetting/ShippingSetting.resolvers.js'
// import * as StoreSetting from '../modules/setting/graphql/types/StoreSetting/StoreSetting.resolvers.js'
// import * as StripeSetting from '../modules/stripe/graphql/types/StripeSetting/StripeSetting.resolvers.js'
// import * as ProductPriceTax from '../modules/tax/graphql/types/Product/Price/ProductPrice.resolvers.js'


var returnResolvers = [];
var returnResolversAdmin = [];

returnResolvers.push(Country.default);
// returnResolvers.push(Currency.default);
// returnResolvers.push(DateTime.default);
// returnResolvers.push(Province.default);
// returnResolvers.push(Timezone.default);
// returnResolvers.push(Url.default);
// returnResolvers.push(Attribute.default);
// returnResolvers.push(Category.default);
// returnResolvers.push(Collection.default);
// returnResolvers.push(FeaturedProduct.default);
// returnResolvers.push(ProductAttribute.default);
// returnResolvers.push(CustomOption.default);
// returnResolvers.push(ProductImage.default);
// returnResolvers.push(Inventory.default);
// returnResolvers.push(ProductPrice.default);
// returnResolvers.push(Variant.default);
// returnResolvers.push(Product.default);
// returnResolvers.push(Cart.default);
// returnResolvers.push(Checkout.default);
// returnResolvers.push(DateResolver.default);
// returnResolvers.push(Price.default);
// returnResolvers.push(ShippingMethod.default);
// returnResolvers.push(ShippingZone).default;
// returnResolvers.push(Weight.default);
// returnResolvers.push(CmsPage.default);
// returnResolvers.push(Menu.default);
// returnResolvers.push(PageInfo.default);
// returnResolvers.push(ThemeConfig.default);
// returnResolvers.push(CODSetting.default);
// returnResolvers.push(Customer.default);
// returnResolvers.push(CustomerSetting.default);
// returnResolvers.push(CustomerGroup.default);
// returnResolvers.push(Order.default);
// returnResolvers.push(PaymentTransaction.default);
// returnResolvers.push(Status.default);
// returnResolvers.push(PaypalSetting.default);
// returnResolvers.push(Coupon.default);
// returnResolvers.push(Setting.default);
// returnResolvers.push(ShippingSetting.default);
// returnResolvers.push(StoreSetting.default);
// returnResolvers.push(StripeSetting.default);
// returnResolvers.push(ProductPriceTax.default);
// returnResolvers.push(TaxClass.default);
// returnResolvers.push(TaxSetting.default);


// returnResolversAdmin.push(AdminUserAdmin.default);
// returnResolversAdmin.push(AttributeAdmin.default);
// returnResolversAdmin.push(CategoryAdmin.default);
// returnResolversAdmin.push(CollectionAdmin.default);
// returnResolversAdmin.push(InventoryAdmin.default);
// returnResolversAdmin.push(ProductAdmin.default);
// returnResolversAdmin.push(CustomerAdmin.default);
// returnResolversAdmin.push(CustomerGroupAdmin.default);
// returnResolversAdmin.push(BestSellerAdmin.default);
// returnResolversAdmin.push(CarrierAdmin.default);
// returnResolversAdmin.push(OrderAdmin.default);
// returnResolversAdmin.push(PaypalSettingAdmin.default);
// returnResolversAdmin.push(CouponAdmin.default);
// returnResolversAdmin.push(StripeSettingAdmin.default);
// returnResolversAdmin.push(TaxSettingAdmin.default);
// returnResolversAdmin.push(PaymentTransactionAdmin.default);
// returnResolversAdmin.push(TaxClassAdmin.default);

const resolvers = mergeResolvers(returnResolvers);
const adminResolvers = mergeResolvers(returnResolversAdmin);

export default {
  resolvers : resolvers,
  adminResolvers: adminResolvers
};
