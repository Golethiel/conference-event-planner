import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  // this array contains objects with links to the image
  // the name, cost, and quantity that the user has selected
  initialState: [
    {
        img: "https://pixabay.com/images/download/business-20031_640.jpg",
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: "https://pixabay.com/images/download/speakers-4109274_640.jpg",
        name: "Speaker",
        cost: 35,
        quantity: 0,
    },
    {
        img: "https://pixabay.com/images/download/public-speaking-3926344_640.jpg",
        name: "Microphones",
        cost: 45,
        quantity: 0,
    },
    {
        img: "https://pixabay.com/images/download/whiteboard-2903269_640.png",
        name: "Whiteboards",
        cost: 80,
        quantity: 0,
    },

    {
        img: "https://pixabay.com/images/download/signpost-235079_640.jpg",
        name: "Signage",
        cost: 80,
        quantity: 0,
    },

  ],


  reducers: {
    // reducer function that increments the quantity of a specific item
    incrementAvQuantity: (state, action) => {
        // action.payload contains the identifier of the item
        // retrieves the item from the state with state[action.payload]
        const item = state[action.payload];
        // if the item exists, it increments by 1
        if (item) {
            item.quantity++;
        }
    },
    // reducer function that decrements the quantity of a specific item
    decrementAvQuantity: (state, action) => {
        // action.payload contains the item identifier
        const item = state[action.payload];
        // if the item exists and its quantity is greater than 0, decrement
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;
