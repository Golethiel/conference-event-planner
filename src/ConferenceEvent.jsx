// import incrementAvQuantity and decrementAvQuantity from avSlice file
import { incrementAvQuantity, decrementAvQuantity } from "./avSlice";
// import the toggleMealSelection function from mealsSlice file
import { toggleMealSelection } from "./mealsSlice";
import React, { useState } from "react";
import "./ConferenceEvent.css";
import TotalCost from "./TotalCost";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "./venueSlice";
const ConferenceEvent = () => {
    const [showItems, setShowItems] = useState(false);
    const [numberOfPeople, setNumberOfPeople] = useState(1);
    // the useSelector() function retrieves venue items from the Redux store state
    const venueItems = useSelector((state) => state.venue);
    // import the add-on items into the ConferenceEvent.jsx component
    const avItems = useSelector((state) => state.av);
    // import the meal items
    const mealsItems = useSelector((state) => state.meals);
    const dispatch = useDispatch();
    // user cannot request more than three auditorium halls
    const remainingAuditoriumQuantity = 3 - venueItems.find(item => item.name === "Auditorium Hall (Capacity:200)").quantity;

    
    const handleToggleItems = () => {
        console.log("handleToggleItems called");
        setShowItems(!showItems);
    };

    // event handler that increases quantity based on user interaction
    const handleAddToCart = (index) => {
        if (venueItems[index].name === "Auditorium Hall (Capacity:200)" && venueItems[index].quantity >= 3) {
          return; 
        }
        dispatch(incrementQuantity(index));
      };
    
      // event handler that decreases quantity based on user interaction
      const handleRemoveFromCart = (index) => {
        if (venueItems[index].quantity > 0) {
          dispatch(decrementQuantity(index));
        }
      };
    const handleIncrementAvQuantity = (index) => {
        dispatch(incrementAvQuantity(index));
    };

    const handleDecrementAvQuantity = (index) => {
        dispatch(decrementAvQuantity(index));
    };
    // calculate the meal subtotal based on the number of people
    const handleMealSelection = (index) => {
        // retrieves the meal item object from mealsItems
        const item = mealsItems[index];
        // checks if the retrieved item is both selected and that its type is mealForPeople
        if (item.selected && item.type === "mealForPeople") {
            // Ensure numberOfPeople is set before toggling selection
            const newNumberOfPeople = item.selected ? numberOfPeople : 0;
            dispatch(toggleMealSelection(index, newNumberOfPeople));
        }
        else {
            dispatch(toggleMealSelection(index));
        }  
    };

    // store all items the user selected in an array
    const getItemsFromTotalCost = () => {
        const items = [];
        venueItems.forEach((item) => {
            if (item.quantity > 0) {
              items.push({ ...item, type: "venue" });
            }
          });
          avItems.forEach((item) => {
            if (
              item.quantity > 0 &&
              !items.some((i) => i.name === item.name && i.type === "av")
            ) {
              items.push({ ...item, type: "av" });
            }
          });
          mealsItems.forEach((item) => {
            if (item.selected) {
              const itemForDisplay = { ...item, type: "meals" };
              if (item.numberOfPeople) {
                itemForDisplay.numberOfPeople = numberOfPeople;
              }
              items.push(itemForDisplay);
            }
          });
          return items;
    };

    const items = getItemsFromTotalCost();

    const ItemsDisplay = ({ items }) => {
        console.log(items);
    return <>
        <div className="display_box1">
            {/* displays a message if no items are selected */}
            {items.length === 0 && <p>No items selected</p>}
            {/* table will have columns: name, unit cost, quantity, and subtotal */}
            <table className="table_item_data">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Unit Cost</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {/* each item creates a table row element */}
                    {items.map((item, index) => (
                        <tr key={index}>
                            <td>{item.name}</td>
                            <td>${item.cost}</td>
                            <td>
                                {item.type === "meals" || item.numberOfPeople
                                ? ` For ${numberOfPeople} people`
                                : item.quantity}
                            </td>
                            {/* calculate the subtotal for each item */}
                            <td>{item.type === "meals" || item.numberOfPeople
                                ? `${item.cost * numberOfPeople}`
                                : `${item.cost * item.quantity}`}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </>
    };
    // the string parameter ' section ' is what is calculated
    const calculateTotalCost = (section) => {
        // resets cost to zero for each calculation
        let totalCost = 0;
        // calculate cost for the venue
        if (section === "venue") {
          venueItems.forEach((item) => {
            totalCost += item.cost * item.quantity;
          });
          // calculate cost for audio and video items
        } else if (section === "av") {
            avItems.forEach((item) => {
                totalCost += item.cost * item.quantity;
            });
          // calculate cost for meals items
        } else if (section === "meals") {
            mealsItems.forEach((item) => {
                if (item.selected) {
                    totalCost += item.cost * numberOfPeople;
                }
            });
        }
        return totalCost;
      };
    // calculate the total cost for the items in the "venue" section
    const venueTotalCost = calculateTotalCost("venue");
    // calculate the total cost for "av" items and store the function call in a variable
    const avTotalCost = calculateTotalCost("av");
    // calculate cost for meals and store in a variable
    const mealsTotalCost = calculateTotalCost("meals");

    const navigateToProducts = (idType) => {
        if (idType == '#venue' || idType == '#addons' || idType == '#meals') {
          if (showItems) { // Check if showItems is false
            setShowItems(!showItems); // Toggle showItems to true only if it's currently false
          }
        }
      }
    
      // object that includes all three subtotals
      const totalCosts = {
        venue: venueTotalCost,
        av: avTotalCost,
        meals: mealsTotalCost,
    };

    return (
        <>
            {/* Nav bar */}
            <navbar className="navbar_event_conference">
                <div className="company_logo">Conference Expense Planner</div>
                <div className="left_navbar">
                    <div className="nav_links">
                        {/* These buttons appear at the top of the page*/}
                        <a href="#venue" onClick={() => navigateToProducts("#venue")} >Venue</a>
                        <a href="#addons" onClick={() => navigateToProducts('#addons')}>Add-ons</a>
                        <a href="#meals" onClick={() => navigateToProducts('#meals')}>Meals</a>
                    </div>
                    <button className="details_button" onClick={() => setShowItems(!showItems)}>
                        Show Details
                    </button>
                </div>
            </navbar>
            <div className="main_container">
                {!showItems
                    ?
                    (
                        <div className="items-information">
                             <div id="venue" className="venue_container container_main">
        <div className="text">
 
          <h1>Venue Room Selection</h1>
        </div>
        <div className="venue_selection">
          {venueItems.map((item, index) => (
            <div className="venue_main" key={index}>
              <div className="img">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="text">{item.name}</div>
              <div>${item.cost}</div>
     <div className="button_container">
        {venueItems[index].name === "Auditorium Hall (Capacity:200)" ? (

          <>
          <button
            className={venueItems[index].quantity === 0 ? "btn-warning btn-disabled" : "btn-minus btn-warning"}
            onClick={() => handleRemoveFromCart(index)}
          >
            &#8211;
          </button>
          <span className="selected_count">
            {venueItems[index].quantity > 0 ? ` ${venueItems[index].quantity}` : "0"}
          </span>
          <button
            className={remainingAuditoriumQuantity === 0? "btn-success btn-disabled" : "btn-success btn-plus"}
            onClick={() => handleAddToCart(index)}
          >
            &#43;
          </button>
        </>
        ) : (
          <div className="button_container">
           <button
              className={venueItems[index].quantity ===0 ? " btn-warning btn-disabled" : "btn-warning btn-plus"}
              onClick={() => handleRemoveFromCart(index)}
            >
               &#8211;
            </button>
            <span className="selected_count">
              {venueItems[index].quantity > 0 ? ` ${venueItems[index].quantity}` : "0"}
            </span>
            <button
              className={venueItems[index].quantity === 10 ? " btn-success btn-disabled" : "btn-success btn-plus"}
              onClick={() => handleAddToCart(index)}
            >
             &#43;
            </button>
            
            
          </div>
        )}
      </div>
            </div>
          ))}
        </div>
        {/* This component displays the total cost of the selected venues */}
        <div className="total_cost">Total Cost: ${venueTotalCost}</div>
        {/* Display the total cost for the selected av items */}
        <div className="total_cost">Total Cost: {avTotalCost}</div>
        {/* Display the total cost for the selected meals */}
        <div className="total_cost">Total Cost: {mealsTotalCost}</div>
      </div>

                            {/*Necessary Add-ons*/}
                            <div id="addons" className="venue_container container_main">


                                <div className="text">

                                    <h1> Add-ons Selection</h1>

                                </div>
                                <div className="addons_selection">
                                    {/* map() function iterates over avItems */}
                                {avItems.map((item, index) => (
                                    <div className="av_data venue_main" key={index}>
                                        <div className="img">
                                            {/* display the item's image and name */}
                                            <img src={item.img} alt={item.name} />
                                        </div>
                                    <div className="text"> {item.name} </div>
                                    {/* display the item's cost */}
                                    <div> ${item.cost} </div>
                                        <div className="addons_btn">
                                            {/* button named btn-warning decrements quantity */}
                                            <button className="btn-warning" onClick={() => handleDecrementAvQuantity(index)}> &ndash; </button>
                                            {/* item's current quantity is displayed between the decrement and increment buttons */}
                                            <span className="quantity-value">{item.quantity}</span>
                                            {/* btn-success increments the quantity */}
                                            <button className=" btn-success" onClick={() => handleIncrementAvQuantity(index)}> &#43; </button>
                                        </div>
                                    </div>
))}
                                </div>
                                <div className="total_cost">Total Cost:</div>

                            </div>

                            {/* Meal Section */}

                            <div id="meals" className="venue_container container_main">

                                <div className="text">

                                    <h1>Meals Selection</h1>
                                </div>

                                <div className="input-container venue_selection">
                                    {/* input box that prompts for the total number of people */}
                                    <label htmlFor="numberOfPeople"><h3>Number of People:</h3></label>
                                    <input type="number" className="input_box5" id="numberOfPeople" value={numberOfPeople}
                                        onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
                                        min="1"
                                    />    
                                </div>
                                {/* container for the meal items */}
                                <div className="meal_selection">
                                    {/* maps over the mealsItems array and generaes HTML */}
                                    {mealsItems.map((item, index) => (
                                        {/* container for each meal item */}
                                        <div className="meal_item" key={index} style={{ padding: 15 }}>
                                            <div className="inner">
                                                {/* checkbox inpput element */}
                                                {/* triggers the handleMealSelection() function upon state change */}
                                                <input type="checkbox" id={ `meal_${index}` }
                                                    checked={ item.selected }
                                                    onChange={() => handleMealSelection(index)}
                                                />
                                                {/* label associated with the checkbox */}
                                                <label htmlFor={`meal_${index}`}> {item.name} </label>
                                            </div>
                                            {/* displays the cost of each meal item */}
                                            <div className="meal_cost">${item.cost}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="total_cost">Total Cost: </div>


                            </div>
                        </div>
                    ) : (
                        <div className="total_amount_detail">
                            {/* renders in a div element */}
                            {/* receives the props totalCosts and ItemsDisplay */}
                            <TotalCost totalCosts={ totalCosts } ItemsDisplay={() => <ItemsDisplay items={ items } />} />
                        </div>
                    )
                }




            </div>
        </>

    );
};

export default ConferenceEvent;
