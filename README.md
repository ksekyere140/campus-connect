# Campus Connect

MATH 1071 · Graphs and trees

Connect 10 campus buildings using 9 cables with no cycles. Stay within the fictional $30,000 budget.

## Run the project

Download the ZIP, extract the folder and open **index.html** in a web browser. Keep the folders together. No sign-in, installation or internet connection is needed.

Select a price to add or remove a cable. A check means the building has a path to the Data Center. You can also use the List view.

## What to demonstrate

Connect the Library and Arts Center to the Data Center. Add the $1,600 cable between them. It creates a triangle, so removing it still leaves those three buildings connected.

A building is a vertex and a cable is an edge. A connected graph without cycles is a tree. A tree on 10 vertices has 10 − 1 = 9 edges. Simply counting nine cables cannot tell us whether every building is connected.

[Build log](Build-Log.md) · [Math used in the project](src/graph.js)

Optional developer commands are `node --test` to run the checks and `node build.js` to make a single-file offline copy. DM Sans is included under the [SIL Open Font License](fonts/OFL.txt).
