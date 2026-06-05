const product = {
  name:     'Wireless Headphones',
  brand:    'SoundMax',
  price:    899.99,
  inStock:  true,
  category: 'Electronics',
  rating:4.5
};


//4.1  Using DOT NOTATION, write code to print the name and price of the product to the console.  [1]
console.log(product.name +":" +product.price);


//4.2  Using BRACKET NOTATION, access and print the brand property.  [1]
console.log(product["brand"]);


//4.3  Add a new property called rating with a value of 4.5 to the product object. Then print the updated object using console.log().  [1]
console.log(product.rating);


//4.4  Write a for...in loop that prints every key and its value from the product object.  [2]

for (const key in product) {
    if (!Object.hasOwn(product, key)) continue;
    
    const element = product[key];
    console.log(product[key])
}