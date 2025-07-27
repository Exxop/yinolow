import { createSlice} from '@reduxjs/toolkit'


// --- 1. Initial State ---
// Defines the initial structure of our cart in the Redux store.
// cartItems: An array to hold all products currently in the cart.
// totalQuantity: The total number of individual items (sum of quantities) in the cart.
// totalPrice: The cumulative price of all items in the cart.

const initialState = {
    cartItems: [],
    totalQuantity: 0,
    totalPrice: 0,
};


// --- Helper Functions (Pure functions to calculate derived state) ---
// These functions are still useful for calculating derived state,
// even though createSlice handles immutability for the main state changes.

const calculateTotalQuantity = (items) => {
    return items.reduce((sum, item) => sum + item.totalQuantity, 0);
};

const calculateTotalPrice = (items) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

// --- 2. Redux Toolkit Slice ---
// createSlice automatically generates action creators and action types,
// and uses Immer internally to allow "mutating" logic safely.

export const cartSlice = createSlice({
    name: 'cart', //  This name is used as the prefix for action types (e.g 'cart/addToCart')
    initialState,
    reducers: {

        // --- addToCart Reducer ---
        // Adds a new item to the cart or increments the quantity of an existing item.
        // action.payload: { id, name, price, image, color, size, quantity }
        addToCart: (state, action) => {
            const {id, name, price, image, color, size, quantity = 1} = action.payload;

            // Create a unique identifier for the item based on its core properties
            const uniqueItemId = `${id}-${color}-${size}`;

            // Check if the item (with the exact color and size) already exists in the cart
            const existingItem = state.cartItems.find(
                (item) => item.uniqueItemId === uniqueItemId // Use the uniqueItemId for direct lookup
            );

            if(existingItem) {
                // if item exists, directly "mutate" the quantity. Immer handlles the immutablility
                existingItem.quantity += quantity;
            } else {
                // if item does not exist, directly push the new item. Immer handles the immutability
                const newItem = {
                    id, 
                    name,
                    price,
                    image,
                    color,
                    size,
                    quantity,
                    uniqueItemId,
                };
                state.cartItems.push(newItem);
            }

            // After modifying cartItems, recalculate totals
            //  We directl assign to stat properties here because Immer allows it
            state.totalQuantity = calculateTotalQuantity(state.cartItems);
            state.totalPrice = calculateTotalPrice(state.cartItems);
        },

        // --- removeItem Reducer ---
        // Removes an item completely from the cart.
        // action.payload: uniqueItemId
        removeItem: (state, action) => {
            const uniqueItemIdToRemove = action.payload;

            // Filter out the item. Immer Handles crating a new array
            state.cartItems = state.cartItems.filter(
                (item) => item.uniqueItemId !== uniqueItemIdToRemove
            );

            // Recalculate totals
            state.totalQuantity = calculateTotalQuantity(state.cartItems);
            state.totalPrice = calculateTotalPrice(state.cartItems);
        },

        // --- updateQuantity Reducer ---
        // Updates the quantity of a specific item in the cart.
        // action.payload: { uniqueItemId, quantity } (new quantity)
        updateQuantity: (state, action) => {
            const { uniqueItemId, quantity } = action.payload;
            const newQuantity = Math.max(0, quantity); // Ensure quantity is non-negative

            const itemToUpdate = state.cartItems.find(
                (item) => item.uniqueItemId === uniqueItemId
            );

            if (itemToUpdate) {
                if (newQuantity === 0) {
                    // if new quantity is 0, remove the item
                    state.cartItems == state.cartItems.filter(
                        (item) => item.uniqueItemId !== uniqueItemId
                    );
                } else {
                    // Otherwise, update the quantity
                    itemToUpdate.quantity = newQuantity;
                }
            }

            // Recalculate totals
            state.totalQuantity = calculateTotalQuantity(state.cartItems);
            state.totalPrice = calculateTotalPrice(state.cartItems);
        },

        // --- resetCart Reducer ---
        // Empties the entire cart.
        resetCart: (state) => {
            // Directly "mutate" state to reset it to initial values
            state.cartItems = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
            // Alternatively, you could use Object.assign(state, initialState)
        },
    }
})

// Action creators are automatically generated for each reducer function defined in `reducers`
export const { addToCart, removeItem, updateQuantity, resetCart } = cartSlice.actions;


// The reducer function itself is exported as default.
export default cartSlice.reducer;