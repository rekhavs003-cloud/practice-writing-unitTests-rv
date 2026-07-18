const {
    addItem,
    removeItem,
    getTotalItems
} = require("../cart");


test("adds item to cart", () => {
    const cart = {};

    addItem(cart, "Apple", 3);

    expect(cart).toEqual({
        Apple: 3
    });
});


test("does not add negative quantity", () => {
    const cart = {};

    addItem(cart, "Apple", -1);

    expect(cart).toEqual({});
});


test("removes item from cart", () => {
    const cart = {
        Apple: 3
    };

    removeItem(cart, "Apple");

    expect(cart).toEqual({});
});


test("returns total number of items", () => {
    const cart = {
        Apple: 3,
        Banana: 2
    };

    expect(getTotalItems(cart)).toBe(5);
});


test("returns 0 for empty cart", () => {
    expect(getTotalItems({})).toBe(0);
});