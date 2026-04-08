module {
  public type Spec = {
    key : Text;
    value : Text;
  };

  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    originalPrice : Nat;
    discountPercent : Nat;
    category : Text;
    imageUrl : Text;
    specs : [Spec];
    badge : ?Text;
  };

  public type Category = {
    id : Text;
    name : Text;
    icon : Text;
  };

  public type ProductsPage = {
    products : [Product];
    total : Nat;
  };
};
