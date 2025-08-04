"use strict";
function test(obj) {
    if ("x" in obj) {
        console.log(obj.x); // obj est maintenant de type A
    }
    else {
        console.log(obj.y); // obj est maintenant de type B
    }
}
test({ x: 10 }); // Affiche 10
test({ y: "Hello" }); // Affiche Hello
