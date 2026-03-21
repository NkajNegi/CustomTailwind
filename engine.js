// DYNAMIC PARSER
import { runDynamicParser } from "./core/parser.js";
// 1. Import all the modules
import { chaiDictionary } from "./core/dictionary.js";
import { injectChaiBaseStyles } from "./core/baseStyles.js";
import { buildAchaiForms } from "./components/Achai-form.js";
import { buildAchaiToggle } from "./components/Achai-toggle.js";
import { buildAchaiNav } from "./components/Achai-nav.js";

function runChaiTailwind() {
  // 2. Setup Base Styles and Components first
  injectChaiBaseStyles();
  buildAchaiToggle();
  buildAchaiForms();
  buildAchaiNav();

  // 3. Run the Scanner and Style Injector
  const allElements = document.querySelectorAll("*");
  allElements.forEach((element) => {
    if (element.className && typeof element.className === "string") {
      const classes = element.className.split(" ");
      classes.forEach((className) => {
        if (chaiDictionary[className]) {
          const stylesToApply = chaiDictionary[className];
          for (let cssProperty in stylesToApply) {
            element.style[cssProperty] = stylesToApply[cssProperty];
          }
        }
      });
    }
  });

  runDynamicParser();
  console.log("☕ ChaiTailwind Engine Loaded Successfully!");
}

// // Start the engine
runChaiTailwind();
