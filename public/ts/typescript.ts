let x: any = prompt("please enter a number... .");
for (let i = 1; i <= x; i++) {
  for (let j = 1; j <= x; j++) {
    if (i > j) {
      document.writeln(`<h1 class="first"> * </h1>`);
    } else if (i === j) {
      document.writeln(`<h1 class="second"> ^ </h1>`);
    } else {
      document.writeln(`<h1 class="therd"> $ </h1>`);
    }
  }
  document.writeln(`</br>`);
}
