import Types "../types/product-catalog";
import ProductCatalogLib "../lib/product-catalog";
import List "mo:core/List";

mixin (
  products : List.List<Types.Product>,
  categories : List.List<Types.Category>,
) {
  public query func getProducts(
    page : Nat,
    pageSize : Nat,
    category : ?Text,
  ) : async Types.ProductsPage {
    ProductCatalogLib.getProducts(products, page, pageSize, category);
  };

  public query func getProduct(id : Nat) : async ?Types.Product {
    ProductCatalogLib.getProduct(products, id);
  };

  public query func getCategories() : async [Types.Category] {
    ProductCatalogLib.getCategories(categories);
  };
};
