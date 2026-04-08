import Types "types/product-catalog";
import ProductCatalogMixin "mixins/product-catalog-api";
import ProductCatalogLib "lib/product-catalog";
import List "mo:core/List";

actor {
  let products : List.List<Types.Product> = ProductCatalogLib.initProducts();
  let categories : List.List<Types.Category> = ProductCatalogLib.initCategories();

  include ProductCatalogMixin(products, categories);
};
