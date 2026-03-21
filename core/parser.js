

export function runDynamicParser() {
  // Selects absolutely every HTML tag on the page and stores them in a NodeList
  const allElements = document.querySelectorAll("*");

  // Pattern 1: Utility classes with values (e.g., chai-bg-red, chai-justify-center)
  const utilityRegex = /^chai-([a-z]+)-(.+)$/;
  // / means starting and / means ending
  // ^ starting of string
  // chai- is our literal text, the class must begin with these exact 5 characters
  // ([a-z]+) is our first capture group. () creates the capture, [a-z] means any letter, + means one or more of them.
  // - literal hyphen
  // (.+) is our second capture group. . literally any character, + means one or more.
  // $ means end of string.

  // Pattern 2: Display classes (e.g., chai-flex, chai-grid)
  const displayRegex = /^chai-(flex|block|grid|inline-block|hidden)$/;
  // | means OR operator. It will match exactly one of these words and nothing else.

  // Pattern 3: Position classes
  const positionRegex = /^chai-(absolute|relative|fixed|sticky|static)$/;
  // Similar to above, matches exactly one of these positioning keywords.

  // Loop through every single element on the web page one by one
  allElements.forEach((element) => {
    // document.getElementbyid ('id');
    // console.log(element.classList);
    // // Output: DOMTokenList(3) ['chai-card', 'chai-bg-red','active', value: 'chai-card chai-bg-red active']

    // element.classList is a DOMTokenList. Array.from() converts it into a real JavaScript Array
    // so we can safely loop through it and remove items without breaking the loop.
    const classes = Array.from(element.classList);

    // Loop through every class attached to the current element
    classes.forEach((className) => {
      // 1. UTILITY CLASSES (Values Attached)
      // .match() tests the class name against our regex. If it matches, it returns an array
      // containing the captured groups. If it doesn't match, it returns null.
      const utilityMatch = className.match(utilityRegex);

      // If utilityMatch is not null, execute this block
      if (utilityMatch) {
        const utility = utilityMatch[1]; // Grabs Capture Group 1 (e.g., 'p', 'bg', 'text')
        const value = utilityMatch[2]; // Grabs Capture Group 2 (e.g., '10', 'red', 'center')

        // --- SPACING (Padding & Margin) ---
        // ^ starts. (p|m) must be exactly 'p' or 'm'.
        // [trblxy]? means it can optionally (?) be followed by ONE letter from this specific set. $ ends.
        if (utility.match(/^(p|m)[trblxy]?$/)) {
          // .startsWith() returns a boolean (true/false)
          const isMargin = utility.startsWith("m");
          // Ternary operator: if isMargin is true, baseProperty = 'margin'. Else, it's 'padding'.
          const baseProperty = isMargin ? "margin" : "padding";

          // isNaN checks "Is Not a Number". If value is purely numbers (e.g., "10"),
          // isNaN is false, so we append "px". If it's text (e.g., "auto"), we leave it as is.
          const finalValue = isNaN(value) ? value : `${value}px`;

          // If the utility is 2 characters long (like 'mt' or 'px'), we need to find the direction
          if (utility.length === 2) {
            const dir = utility[1]; // Grabs the second letter (index 1)

            if (dir === "x") {
              // Applies to both Left and Right (X-axis)
              element.style[`${baseProperty}Left`] = finalValue;
              element.style[`${baseProperty}Right`] = finalValue;
            } else if (dir === "y") {
              // Applies to both Top and Bottom (Y-axis)
              element.style[`${baseProperty}Top`] = finalValue;
              element.style[`${baseProperty}Bottom`] = finalValue;
            } else {
              // Creates a mapping object for our shortcut letters
              const directions = {
                t: "Top",
                b: "Bottom",
                l: "Left",
                r: "Right",
              };
              // Dynamically builds the CSS property name (e.g., 'margin' + 'Top' = 'marginTop')
              element.style[baseProperty + directions[dir]] = finalValue;
            }
          } else {
            // If length is 1 (just 'p' or 'm'), apply it to all 4 sides
            element.style[baseProperty] = finalValue;
          }
        }

        // FLEXBOX & GRID ALIGNMENT
        else if (utility === "items") {
          // Directly sets CSS align-items property for cross-axis alignment
          element.style.alignItems = value;
        } else if (utility === "justify") {
          // Object mapping tailwind syntax to standard CSS values
          const map = {
            between: "space-between",
            around: "space-around",
            evenly: "space-evenly",
            start: "flex-start",
            end: "flex-end",
            center: "center",
          };
          // Looks up the value in the map. || acts as a fallback if the key doesn't exist.
          element.style.justifyContent = map[value] || value;
        }

        // POSITIONING COORDINATES
        // .includes() checks if our utility word exists in this specific array
        else if (["top", "right", "bottom", "left", "z"].includes(utility)) {
          // Applies the coordinate, dynamically adding 'px' if it's a number
          element.style[utility] = isNaN(value) ? value : `${value}px`;
        }

        // GRID SYSTEM
        else if (utility === "grid" && value.startsWith("cols-")) {
          // .split('-') turns "cols-3" into an array ["cols", "3"]. [1] grabs the "3".
          const cols = value.split("-")[1];
          // Uses the CSS repeat() function to generate equal-width columns dynamically
          element.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
        } else if (utility === "col" && value.startsWith("span-")) {
          const span = value.split("-")[1];
          // Tells the grid item how many columns it should stretch across
          element.style.gridColumn = `span ${span} / span ${span}`;
        } else if (utility === "gap") {
          if (value.startsWith("x-")) {
            const val = value.split("-")[1];
            element.style.columnGap = isNaN(val) ? val : `${val}px`;
          } else if (value.startsWith("y-")) {
            const val = value.split("-")[1];
            element.style.rowGap = isNaN(val) ? val : `${val}px`;
          } else {
            element.style.gap = isNaN(value) ? value : `${value}px`;
          }
        }

        // --- COLORS (Background & Text) ---
        else if (utility === "bg") {
          // Maps directly to the background-color CSS property
          element.style.backgroundColor = value;
        } else if (utility === "text") {
          // Checks if the value is a text-alignment word
          if (["center", "left", "right", "justify"].includes(value)) {
            element.style.textAlign = value;
          } else {
            // If it's not an alignment word, we assume it's a color (e.g., 'white' or '#000')
            element.style.color = value;
          }
        }

        // --- BORDERS & RADIUS ---
        else if (utility === "border") {
          // Uses template literals to build the border shorthand, falling back to #444 if var fails
          element.style.border = `${value}px solid var(--border-color, #444)`;
        } else if (utility === "rounded") {
          element.style.borderRadius = isNaN(value) ? value : `${value}px`;
        }

        // Janitor duty: Removes the custom class from the HTML element now that the inline style is applied
        element.classList.remove(className);
      }

      // CLASSES (Flex, Block, Hidden)
      const displayMatch = className.match(displayRegex);
      if (displayMatch) {
        // If the matched word is 'hidden', set CSS display to 'none'. Otherwise, use the matched word.
        element.style.display =
          displayMatch[1] === "hidden" ? "none" : displayMatch[1];
        element.classList.remove(className);
      }

      // CLASSES (Sticky, Absolute)
      const positionMatch = className.match(positionRegex);
      if (positionMatch) {
        // Directly applies the captured position keyword
        element.style.position = positionMatch[1];
        element.classList.remove(className);
      }
    });
  });

  console.log("⚡ Regex Dynamic Chai Parser executed");
}
