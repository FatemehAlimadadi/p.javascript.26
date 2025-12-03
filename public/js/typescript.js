var x = prompt("please enter a number... .");
for (var i = 1; i <= x; i++) {
    for (var j = 1; j <= x; j++) {
        if (i > j) {
            document.writeln("<h1 class=\"first\"> * </h1>");
        }
        else if (i === j) {
            document.writeln("<h1 class=\"second\"> ^ </h1>");
        }
        else {
            document.writeln("<h1 class=\"therd\"> $ </h1>");
        }
    }
    document.writeln("</br>");
}
